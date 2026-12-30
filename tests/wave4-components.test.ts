import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createContext, runInContext } from 'node:vm'
import { compile } from 'fuckmp'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

const uiRoot = fileURLToPath(new URL('../', import.meta.url))

interface WeChatRelation {
  type: string
  target?: object
  linked?: (target: WeChatInstance) => void
  unlinked?: (target: WeChatInstance) => void
}

interface WeChatComponentOptions {
  properties?: Record<string, { type?: unknown; value?: unknown }>
  data?: Record<string, unknown> | (() => Record<string, unknown>)
  methods?: Record<string, (...args: unknown[]) => unknown>
  lifetimes?: Record<string, (...args: unknown[]) => unknown>
  observers?: Record<string, (...args: unknown[]) => void>
  behaviors?: Array<object | string>
  relations?: Record<string, WeChatRelation>
  export?: () => Record<string, unknown>
}

interface WeChatInstance {
  data: Record<string, unknown>
  viewData: Record<string, unknown>
  properties: Record<string, unknown>
  methods?: Record<string, (...args: unknown[]) => unknown>
  lifetimes?: Record<string, (...args: unknown[]) => unknown>
  observers?: Record<string, (...args: unknown[]) => void>
  behaviors?: Array<object | string>
  relations?: Record<string, WeChatRelation>
  triggerEvent: ReturnType<typeof vi.fn>
  setData: ReturnType<typeof vi.fn>
  [methodName: string]: unknown
}

const mockWxCalls = {
  previewCalls: [] as Array<{ current: string; urls: string[] }>,
  scrollCalls: [] as Array<{ scrollTop: number; duration: number }>,
  navigateCalls: [] as Array<{ url: string }>
}

function applyNativePatch(target: Record<string, unknown>, patch: Record<string, unknown>) {
  for (const [key, value] of Object.entries(patch)) {
    const parts = [...key.matchAll(/\[(\d+)\]|([^.[\]]+)/g)].map(([, idx, prop]) =>
      idx === undefined ? prop! : Number(idx)
    )
    let cursor: Record<string, unknown> | unknown[] = target
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i]!
      const nextIsArray = typeof parts[i + 1] === 'number'
      const record = cursor as Record<string, unknown>
      const existing = record[String(part)]
      if (!existing || typeof existing !== 'object' || Array.isArray(existing) !== nextIsArray) {
        record[String(part)] = nextIsArray ? [] : {}
      }
      cursor = record[String(part)] as Record<string, unknown> | unknown[]
    }
    const last = parts.at(-1)!
    ;(cursor as Record<string, unknown>)[String(last)] = structuredClone(value)
  }
}

async function loadCompiledComponent(
  outputDir: string,
  componentModulePath: string,
  runtimeCache: Map<string, { exports: unknown }>
): Promise<{ options: WeChatComponentOptions; wxml: string; wxss: string }> {
  const jsPath = join(outputDir, `${componentModulePath}.js`)
  const [js, wxml, wxss] = await Promise.all([
    readFile(jsPath, 'utf8'),
    readFile(join(outputDir, `${componentModulePath}.wxml`), 'utf8'),
    readFile(join(outputDir, `${componentModulePath}.wxss`), 'utf8')
  ])
  const runtimeReq = js.match(/\(['"]([^'"]*\/runtime-injection\.js)['"]\)/)?.[1]
  if (!runtimeReq) throw new Error(`Missing runtime-injection in ${componentModulePath}`)
  const runtimePath = join(dirname(jsPath), runtimeReq)
  const runtimeCode = await readFile(runtimePath, 'utf8')
  const cachedModule = runtimeCache.get(runtimePath)
  const runtimeModule = cachedModule ?? { exports: {} }
  const componentCalls: WeChatComponentOptions[] = []
  const nodeRequire = createRequire(resolve(jsPath))

  const sandbox: Record<string, unknown> = {
    console,
    setTimeout,
    clearTimeout,
    Date,
    module: runtimeModule,
    Behavior: (def: Record<string, unknown>) => ({ ...def }),
    Component: (opts: WeChatComponentOptions) => {
      componentCalls.push(opts)
    },
    wx: {
      nextTick: (cb: () => void) => queueMicrotask(cb),
      previewImage: (opts: { current: string; urls: string[] }) => {
        mockWxCalls.previewCalls.push(opts)
      },
      pageScrollTo: (opts: { scrollTop: number; duration: number }) => {
        mockWxCalls.scrollCalls.push(opts)
      },
      navigateTo: (opts: { url: string }) => {
        mockWxCalls.navigateCalls.push(opts)
      }
    }
  }
  const cjsKey = 'req' + 'uire'
  sandbox[cjsKey] = (id: string) => {
    if (id === runtimeReq) return runtimeModule.exports
    const rel = relative(outputDir, resolve(dirname(jsPath), id)).replace(/\\/g, '/')
    if (id.startsWith('.') && !rel.startsWith('../') && !isAbsolute(rel) && /(?:^|\/)__fmp_setup\/[^/]+\.js$/.test(rel)) {
      return nodeRequire(id)
    }
    throw new Error(`Unexpected module request: ${id}`)
  }

  const vmContext = createContext(sandbox)
  if (!cachedModule) {
    runInContext(`(function(module) {\n${runtimeCode}\n})(module)`, vmContext)
    runtimeCache.set(runtimePath, runtimeModule)
  }
  runInContext(js, vmContext)
  if (componentCalls.length !== 1) {
    throw new Error(`Expected single Component() call in ${componentModulePath}`)
  }
  return { options: componentCalls[0]!, wxml, wxss }
}

function mountComponent(options: WeChatComponentOptions, initialProps: Record<string, unknown> = {}): WeChatInstance {
  const defaultProps = Object.fromEntries(
    Object.entries(options.properties ?? {}).map(([k, def]) => [k, structuredClone(def.value)])
  )
  const properties = { ...defaultProps, ...structuredClone(initialProps) }
  const rawData = typeof options.data === 'function' ? options.data() : (options.data ?? {})
  const data: Record<string, unknown> = { ...structuredClone(rawData), ...structuredClone(properties) }
  const viewData = structuredClone(data)

  const rawSetData = vi.fn((patch: Record<string, unknown>, callback?: () => void) => {
    if (instance.setData === rawSetData) applyNativePatch(data, patch)
    applyNativePatch(viewData, patch)
    options.observers?.['**']?.call(instance)
    if (callback) queueMicrotask(callback)
  })

  const instance: WeChatInstance = {
    ...options,
    ...(options.methods ?? {}),
    data,
    viewData,
    properties,
    triggerEvent: vi.fn(),
    setData: rawSetData
  }

  options.lifetimes?.created?.call(instance)
  options.lifetimes?.attached?.call(instance)
  return instance
}

function unmountComponent(instance: WeChatInstance) {
  instance.lifetimes?.detached?.call(instance)
}

function updateProps(instance: WeChatInstance, patch: Record<string, unknown>) {
  for (const [key, value] of Object.entries(patch)) {
    instance.properties[key] = structuredClone(value)
    instance.data[key] = structuredClone(value)
    instance.viewData[key] = structuredClone(value)
    instance.observers?.[key]?.call(instance, value)
  }
  instance.observers?.['**']?.call(instance)
}

function linkRelations(child: WeChatInstance, ancestors: WeChatInstance[]): () => void {
  const activeLinks: Array<[WeChatRelation, WeChatInstance]> = []
  for (const relation of Object.values(child.relations ?? {})) {
    if (relation.type !== 'ancestor') continue
    const matchedAncestor = ancestors.find(
      ancestor =>
        Boolean(relation.target && ancestor.behaviors?.includes(relation.target)) &&
        Object.values(ancestor.relations ?? {}).some(
          ancRel => ancRel.type === 'descendant' && Boolean(ancRel.target && child.behaviors?.includes(ancRel.target))
        )
    )
    if (!matchedAncestor) continue
    relation.linked?.call(child, matchedAncestor)
    activeLinks.push([relation, matchedAncestor])
  }
  return () => {
    for (const [relation, target] of activeLinks) {
      relation.unlinked?.call(child, target)
    }
  }
}

async function flushMicrotasks() {
  for (let i = 0; i < 4; i++) {
    await new Promise<void>(resolveTick => setImmediate(resolveTick))
  }
}

describe('Wave 4 新增 20 个 Naive UI 组件编译与运行时边界回归', () => {
  let rootDir: string
  let outputDir: string
  let hostPageWxml = ''
  const runtimeCache = new Map<string, { exports: unknown }>()
  const componentPathByTag = new Map<string, string>()

  beforeAll(async () => {
    rootDir = await mkdtemp(join(tmpdir(), 'fmp-ui-wave4-'))
    const inputDir = join(rootDir, 'src')
    outputDir = join(rootDir, 'out')
    await mkdir(join(rootDir, 'node_modules'), { recursive: true })
    await symlink(uiRoot, join(rootDir, 'node_modules/fuckmp-ui'), 'junction')
    await mkdir(join(inputDir, 'pages'), { recursive: true })

    await writeFile(
      join(inputDir, 'pages/wave4.vue'),
      `<template>
        <NConfigProvider theme="dark" primary-color="#7c3aed">
          <NGrid :cols="24" :x-gap="12" :y-gap="8">
            <NGi :span="12" :x-gap="12">左栏</NGi>
            <NGi :span="6" :offset="6" :x-gap="12">右栏</NGi>
            <NGi :span="36" :cols="0">越界夹紧</NGi>
          </NGrid>
          <NBreadcrumb separator=">">
            <NBreadcrumbItem label="首页" clickable />
            <NBreadcrumbItem label="详情" last />
          </NBreadcrumb>
          <NBackTop :scroll-top="240" />
          <NCarousel />
          <NImage />
          <NDescriptions :column="2" bordered>
            <NDescriptionsItem label="A" value="1" />
            <NDescriptionsItem label="B" value="2" :span="2" />
            <NDescriptionsItem label="C" value="3" :span="5" :cols="0" />
          </NDescriptions>
          <NStatistic label="UV" value="100" />
          <NNumberAnimation :from="0" :to="100" />
          <NTimeline>
            <NTimelineItem type="success" title="启动" />
            <NTimelineItem type="info" title="完成" last />
          </NTimeline>
          <NEllipsis text="省略测试" :line-clamp="2" />
          <NPopover title="提示" content="内容" />
          <NDataTable />
          <NTree />
          <NCalendar />
          <NWatermark content="机密" />
        </NConfigProvider>
      </template>
      <script setup lang="ts">
      import NBackTop from 'fuckmp-ui/back-top'
      import NBreadcrumb from 'fuckmp-ui/breadcrumb'
      import NBreadcrumbItem from 'fuckmp-ui/breadcrumb-item'
      import NCalendar from 'fuckmp-ui/calendar'
      import NCarousel from 'fuckmp-ui/carousel'
      import NConfigProvider from 'fuckmp-ui/config-provider'
      import NDataTable from 'fuckmp-ui/data-table'
      import NDescriptions from 'fuckmp-ui/descriptions'
      import NDescriptionsItem from 'fuckmp-ui/descriptions-item'
      import NEllipsis from 'fuckmp-ui/ellipsis'
      import NGi from 'fuckmp-ui/gi'
      import NGrid from 'fuckmp-ui/grid'
      import NImage from 'fuckmp-ui/image'
      import NNumberAnimation from 'fuckmp-ui/number-animation'
      import NPopover from 'fuckmp-ui/popover'
      import NStatistic from 'fuckmp-ui/statistic'
      import NTimeline from 'fuckmp-ui/timeline'
      import NTimelineItem from 'fuckmp-ui/timeline-item'
      import NTree from 'fuckmp-ui/tree'
      import NWatermark from 'fuckmp-ui/watermark'
      </script>`
    )

    const result = await compile({ input: inputDir, output: outputDir, appId: 'touristappid' })
    expect(result.errors).toEqual([])
    expect(result.warnings).toEqual([])

    hostPageWxml = await readFile(join(outputDir, 'pages/wave4.wxml'), 'utf8')
    const hostJson = JSON.parse(await readFile(join(outputDir, 'pages/wave4.json'), 'utf8')) as {
      usingComponents: Record<string, string>
    }
    for (const [tag, relPath] of Object.entries(hostJson.usingComponents)) {
      const normalized = relative(outputDir, resolve(outputDir, 'pages', relPath)).replace(/\\/g, '/')
      componentPathByTag.set(tag, normalized)
    }
  })

  afterAll(async () => {
    if (rootDir) await rm(rootDir, { recursive: true, force: true })
  })

  async function createUiInstance(tag: string, props: Record<string, unknown> = {}) {
    const compPath = componentPathByTag.get(tag)
    if (!compPath) throw new Error(`Component ${tag} not registered in pages/wave4.json`)
    const { options, wxml, wxss } = await loadCompiledComponent(outputDir, compPath, runtimeCache)
    return { instance: mountComponent(options, props), options, wxml, wxss }
  }

  it('NGrid / NGi 内联展开为零组件实例，且 NDescriptionsItem :span="2" 宿主宽度编译期静态折叠为 100%', () => {
    expect(componentPathByTag.has('n-grid')).toBe(false)
    expect(componentPathByTag.has('n-gi')).toBe(false)
    expect(hostPageWxml).not.toContain('<n-grid')
    expect(hostPageWxml).not.toContain('<n-gi')
    expect(hostPageWxml).not.toContain('Infinity')
    expect(hostPageWxml).toContain('width: 50%; margin-left: 0px; padding-left: 6px; padding-right: 6px;')
    expect(hostPageWxml).toContain('width: 25%; margin-left: 25%; padding-left: 6px; padding-right: 6px;')
    expect(hostPageWxml).toContain('width: 100%; margin-left: 0px; padding-left: 0px; padding-right: 0px;')
    expect(hostPageWxml).toContain('style="box-sizing: border-box; width: 100%;"')
  })

  it('ConfigProvider、Breadcrumb/BreadcrumbItem、BackTop、Descriptions 与 Timeline 原生联动与边界守卫', async () => {
    const { instance: cfg } = await createUiInstance('n-config-provider', {
      theme: 'dark',
      primaryColor: '#7c3aed',
      borderRadius: '10px'
    })
    expect(String(cfg.viewData.themeVarsStyle)).toContain('--fmp-ui-primary-color: #7c3aed')
    expect(String(cfg.viewData.themeVarsStyle)).toContain('--fmp-ui-surface: #18181c')
    expect(String(cfg.viewData.themeVarsStyle)).toContain('--fmp-ui-radius: 10px')

    const { instance: bc } = await createUiInstance('n-breadcrumb', { separator: '>' })
    const { instance: bItem } = await createUiInstance('n-breadcrumb-item', {
      label: '订单',
      href: '/pages/orders/index'
    })
    const unlinkBc = linkRelations(bItem, [bc])
    await flushMicrotasks()
    expect(bItem.viewData.resolvedSeparator).toBe('>')
    mockWxCalls.navigateCalls.length = 0
    ;(bItem.onItemTap as () => void).call(bItem)
    expect(bItem.triggerEvent).toHaveBeenCalledWith('click')
    expect(mockWxCalls.navigateCalls).toEqual([{ url: '/pages/orders/index' }])
    updateProps(bItem, { disabled: true })
    ;(bItem.onItemTap as () => void).call(bItem)
    expect(mockWxCalls.navigateCalls).toHaveLength(1)
    unlinkBc()

    const { instance: backTop, wxss: backTopWxss } = await createUiInstance('n-back-top', {
      scrollTop: 100,
      visibilityHeight: 180,
      duration: 240
    })
    expect(backTopWxss).not.toContain('pointer-events')
    expect(backTop.viewData.isVisible).toBe(false)
    mockWxCalls.scrollCalls.length = 0
    ;(backTop.handleTap as () => void).call(backTop)
    expect(mockWxCalls.scrollCalls).toHaveLength(0)

    updateProps(backTop, { scrollTop: 220 })
    await flushMicrotasks()
    expect(backTop.viewData.isVisible).toBe(true)
    ;(backTop.handleTap as () => void).call(backTop)
    expect(mockWxCalls.scrollCalls).toEqual([{ scrollTop: 0, duration: 240 }])
    expect(backTop.triggerEvent).toHaveBeenCalledWith('click')

    const { instance: desc } = await createUiInstance('n-descriptions', {
      bordered: false,
      labelPlacement: 'left',
      separator: '：'
    })
    const { instance: descItem } = await createUiInstance('n-descriptions-item', {
      label: '引擎',
      value: 'Skyline'
    })
    const unlinkDesc = linkRelations(descItem, [desc])
    await flushMicrotasks()
    expect(descItem.viewData.formattedLabel).toBe('引擎：')
    updateProps(desc, { bordered: true })
    await flushMicrotasks()
    expect(descItem.viewData.isBordered).toBe(true)
    expect(descItem.viewData.formattedLabel).toBe('引擎')
    unlinkDesc()

    const { instance: tl } = await createUiInstance('n-timeline', { horizontal: true, iconSize: 20 })
    const { instance: tlItem } = await createUiInstance('n-timeline-item', {
      type: 'success',
      color: '#18a058',
      title: '发布'
    })
    const unlinkTl = linkRelations(tlItem, [tl])
    await flushMicrotasks()
    expect(tlItem.viewData.isHorizontal).toBe(true)
    expect(String(tlItem.viewData.circleStyle)).toContain('width: 20px; height: 20px; border-color: #18a058;')
    unlinkTl()
  })

  it('Carousel、Image、NumberAnimation、Ellipsis、Popover 与 Watermark 动效状态机及定时器清理边界', async () => {
    const { instance: carousel, wxml: carouselWxml } = await createUiInstance('n-carousel', {
      currentIndex: 0,
      loop: true,
      slides: [{ title: '一' }, { title: '二' }, { title: '三' }]
    })
    expect(carouselWxml).toContain('<swiper')
    expect(carouselWxml).toContain('<swiper-item')
    ;(carousel.prev as () => void).call(carousel)
    await flushMicrotasks()
    expect(carousel.viewData.currentIndex).toBe(2)
    expect(carousel.triggerEvent).toHaveBeenCalledWith('change', 2)
    ;(carousel.next as () => void).call(carousel)
    await flushMicrotasks()
    expect(carousel.viewData.currentIndex).toBe(0)

    updateProps(carousel, { loop: false, currentIndex: 0 })
    ;(carousel.prev as () => void).call(carousel)
    await flushMicrotasks()
    expect(carousel.viewData.currentIndex).toBe(0)

    const { instance: img } = await createUiInstance('n-image', {
      src: '/assets/missing-cover.png',
      fallbackSrc: '/assets/fallback-cover.png',
      objectFit: 'contain'
    })
    expect(img.viewData.wechatImageMode).toBe('aspectFit')
    ;(img.handleError as (e: unknown) => void).call(img, { detail: { errMsg: '404' } })
    await flushMicrotasks()
    expect(img.viewData.triedFallback).toBe(true)
    expect(img.viewData.activeSrc).toBe('/assets/fallback-cover.png')
    expect(img.viewData.hasFailed).toBe(false)
    ;(img.handleLoad as (e: unknown) => void).call(img, { detail: { width: 100 } })
    await flushMicrotasks()
    expect(img.viewData.isLoaded).toBe(true)
    mockWxCalls.previewCalls.length = 0
    ;(img.handleTap as () => void).call(img)
    expect(mockWxCalls.previewCalls).toEqual([
      { current: '/assets/fallback-cover.png', urls: ['/assets/fallback-cover.png'] }
    ])

    const { instance: numAnim } = await createUiInstance('n-number-animation', {
      from: 0,
      to: 12345.6,
      duration: 80,
      precision: 1,
      showSeparator: true
    })
    await new Promise<void>(r => setTimeout(r, 140))
    await flushMicrotasks()
    expect(numAnim.viewData.formattedValue).toBe('12,345.6')
    expect(numAnim.triggerEvent).toHaveBeenCalledWith('finish')
    updateProps(numAnim, { to: 99999, duration: 500 })
    unmountComponent(numAnim)

    const { instance: ellipsis, wxml: ellipsisWxml } = await createUiInstance('n-ellipsis', {
      text: '长文本',
      lineClamp: 2,
      expandTrigger: 'click',
      expanded: false
    })
    expect(ellipsisWxml).toContain('max-lines=')
    expect(ellipsis.viewData.clampStyle).toBe('-webkit-line-clamp: 2;')
    ;(ellipsis.handleTap as () => void).call(ellipsis)
    await flushMicrotasks()
    expect(ellipsis.viewData.expanded).toBe(true)
    expect(ellipsis.viewData.clampStyle).toBe('')
    expect(ellipsis.triggerEvent).toHaveBeenCalledWith('expandChange', true)

    const { instance: pop } = await createUiInstance('n-popover', {
      show: false,
      theme: 'dark',
      content: 'Tooltip'
    })
    expect(pop.viewData.rendered).toBe(false)
    ;(pop.onTriggerTap as () => void).call(pop)
    await flushMicrotasks()
    expect(pop.viewData.show).toBe(true)
    expect(pop.viewData.rendered).toBe(true)
    ;(pop.onTriggerTap as () => void).call(pop)
    await flushMicrotasks()
    expect(pop.viewData.show).toBe(false)
    expect(pop.viewData.closing).toBe(true)
    expect(pop.viewData.rendered).toBe(true)
    await new Promise<void>(r => setTimeout(r, 180))
    await flushMicrotasks()
    expect(pop.viewData.closing).toBe(false)
    expect(pop.viewData.rendered).toBe(false)
    unmountComponent(pop)

    const { instance: wm, wxss: wmWxss } = await createUiInstance('n-watermark', {
      content: 'CONFIDENTIAL',
      rows: 99,
      cols: 99,
      rotate: -18
    })
    expect(wmWxss).not.toContain('pointer-events')
    expect((wm.viewData.rowIndexes as number[]).length).toBe(20)
    expect((wm.viewData.colIndexes as number[]).length).toBe(12)
  })

  it('DataTable、Tree（扁平化/手风琴/关键词过滤/复选）与 Calendar（闰年算术/区间禁选/跨月切换）边界准确', async () => {
    const { instance: table } = await createUiInstance('n-data-table', {
      columns: [
        { key: 'name', title: '名称', width: 120, ellipsis: true },
        { key: 'count', title: '数量', align: 'right' }
      ],
      data: [{ key: 'r1', name: '引擎', count: 2 }]
    })
    expect((table.viewData.normalizedRows as unknown[]).length).toBe(1)
    ;(table.onRowTap as (idx: number) => void).call(table, 0)
    expect(table.triggerEvent).toHaveBeenCalledWith('rowClick', {
      row: { key: 'r1', name: '引擎', count: 2 },
      rowIndex: 0
    })

    const treeNodes = [
      {
        key: 'a',
        label: '前端架构',
        children: [
          { key: 'a1', label: 'Skyline 引擎' },
          { key: 'a2', label: '禁用子节点', disabled: true }
        ]
      },
      {
        key: 'b',
        label: '编译管线',
        children: [{ key: 'b1', label: 'WXS 降级' }]
      }
    ]
    const { instance: tree } = await createUiInstance('n-tree', {
      data: treeNodes,
      accordion: true,
      checkable: true,
      expandedKeys: ['a'],
      selectedKeys: [],
      checkedKeys: []
    })
    expect((tree.viewData.visibleNodes as Array<{ rawKey: string }>).map(n => n.rawKey)).toEqual([
      'a',
      'a1',
      'a2',
      'b'
    ])

    ;(tree.onSwitcherTap as (k: string) => void).call(tree, 'b')
    await flushMicrotasks()
    expect(tree.viewData.expandedKeys).toEqual(['b'])
    expect((tree.viewData.visibleNodes as Array<{ rawKey: string }>).map(n => n.rawKey)).toEqual([
      'a',
      'b',
      'b1'
    ])

    updateProps(tree, { pattern: 'skyline' })
    await flushMicrotasks()
    expect((tree.viewData.visibleNodes as Array<{ rawKey: string }>).map(n => n.rawKey)).toEqual([
      'a',
      'a1'
    ])

    updateProps(tree, { pattern: '' })
    await flushMicrotasks()
    ;(tree.onCheckboxTap as (k: string) => void).call(tree, 'a2')
    expect(tree.viewData.checkedKeys).toEqual([])
    ;(tree.onCheckboxTap as (k: string) => void).call(tree, 'b1')
    await flushMicrotasks()
    expect(tree.viewData.checkedKeys).toEqual(['b1'])
    ;(tree.onRowTap as (k: string) => void).call(tree, 'b1')
    await flushMicrotasks()
    expect(tree.viewData.selectedKeys).toEqual(['b1'])

    const { instance: cal } = await createUiInstance('n-calendar', {
      value: '2024-02-15',
      minDate: '2024-02-10',
      maxDate: '2024-03-05'
    })
    expect(cal.viewData.panelTitle).toBe('2024 年 02 月')
    const febCells = cal.viewData.calendarCells as Array<{
      date: string
      inCurrentMonth: boolean
      disabled: boolean
      year: number
      month: number
    }>
    expect(febCells).toHaveLength(42)
    expect(febCells.some(c => c.date === '2024-02-29' && c.inCurrentMonth)).toBe(true)
    const disabledEarly = febCells.find(c => c.date === '2024-02-05')!
    expect(disabledEarly.disabled).toBe(true)

    ;(cal.selectDate as (d: string, dis: boolean, y: number, m: number) => void).call(
      cal,
      '2024-02-05',
      true,
      2024,
      2
    )
    expect(cal.viewData.value).toBe('2024-02-15')

    ;(cal.selectDate as (d: string, dis: boolean, y: number, m: number) => void).call(
      cal,
      '2024-03-01',
      false,
      2024,
      3
    )
    await flushMicrotasks()
    expect(cal.viewData.value).toBe('2024-03-01')
    expect(cal.viewData.panelTitle).toBe('2024 年 03 月')
    expect(cal.triggerEvent).toHaveBeenCalledWith('panelChange', { year: 2024, month: 3 })
    expect(cal.triggerEvent).toHaveBeenCalledWith('change', '2024-03-01')

    // 非闰年 2 月 29 日与 4 月 31 日等非法日期不得篡改当前面板年月
    updateProps(cal, { value: '2025-02-29' })
    await flushMicrotasks()
    expect(cal.viewData.panelTitle).toBe('2024 年 03 月')
    updateProps(cal, { value: '2026-04-31' })
    await flushMicrotasks()
    expect(cal.viewData.panelTitle).toBe('2024 年 03 月')

    // Popover 外部透明遮罩点击自动收起，manual 模式忽略遮罩点击
    const { instance: popClick } = await createUiInstance('n-popover', {
      show: true,
      trigger: 'click'
    })
    ;(popClick.onMaskTap as () => void).call(popClick)
    await flushMicrotasks()
    expect(popClick.viewData.show).toBe(false)
    expect(popClick.viewData.closing).toBe(true)
    unmountComponent(popClick)

    const { instance: popManual } = await createUiInstance('n-popover', {
      show: true,
      trigger: 'manual'
    })
    ;(popManual.onMaskTap as () => void).call(popManual)
    await flushMicrotasks()
    expect(popManual.viewData.show).toBe(true)
    unmountComponent(popManual)

    // Tree 重复 key / 自引用子节点保护不触发无限递归
    const cyclicNode: { key: string; label: string; children?: unknown[] } = {
      key: 'cyc',
      label: '环节点'
    }
    cyclicNode.children = [cyclicNode]
    updateProps(tree, { data: [cyclicNode], expandedKeys: ['cyc'] })
    await flushMicrotasks()
    expect((tree.viewData.visibleNodes as Array<{ rawKey: string }>).map(n => n.rawKey)).toEqual([
      'cyc'
    ])
  })
})
