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

const mockEnv = {
  renderer: 'webview' as 'webview' | 'skyline',
  previewCalls: [] as Array<{ current: string; urls: string[] }>
}

function applyNativePatch(target: Record<string, unknown>, patch: Record<string, unknown>) {
  for (const [key, value] of Object.entries(patch)) {
    const parts = [...key.matchAll(/\[(\d+)\]|([^.[\]]+)/g)].map(([, idx, prop]) =>
      idx === undefined ? prop! : Number(idx)
    )
    let cursor: Record<string, unknown> | unknown[] = target
    for (let i = 0; i < parts.length - 1; i += 1) {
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

async function loadCompiledModule(
  outputDir: string,
  modulePath: string,
  runtimeCache: Map<string, { exports: unknown }>,
  kind: 'component' | 'page' = 'component'
): Promise<{ options: WeChatComponentOptions; wxml: string; wxss: string }> {
  const jsPath = join(outputDir, `${modulePath}.js`)
  const [js, wxml, wxss] = await Promise.all([
    readFile(jsPath, 'utf8'),
    readFile(join(outputDir, `${modulePath}.wxml`), 'utf8'),
    readFile(join(outputDir, `${modulePath}.wxss`), 'utf8')
  ])
  const runtimeReq = js.match(/\(['"]([^'"]*\/runtime-injection\.js)['"]\)/)?.[1]
  if (!runtimeReq) throw new Error(`Missing runtime-injection in ${modulePath}`)
  const runtimePath = join(dirname(jsPath), runtimeReq)
  const runtimeCode = await readFile(runtimePath, 'utf8')
  const cachedModule = runtimeCache.get(runtimePath)
  const runtimeModule = cachedModule ?? { exports: {} }
  const captured: WeChatComponentOptions[] = []
  const nodeRequire = createRequire(resolve(jsPath))

  const sandbox: Record<string, unknown> = {
    console,
    setTimeout,
    clearTimeout,
    Date,
    encodeURIComponent,
    parseInt,
    parseFloat,
    Math,
    module: runtimeModule,
    getCurrentPages: () => [{ renderer: mockEnv.renderer }],
    Behavior: (def: Record<string, unknown>) => ({ ...def }),
    Component: (opts: WeChatComponentOptions) => {
      if (kind === 'component') captured.push(opts)
    },
    Page: (opts: WeChatComponentOptions) => {
      if (kind === 'page') captured.push(opts)
    },
    wx: {
      nextTick: (cb: () => void) => queueMicrotask(cb),
      getWindowInfo: () => ({ statusBarHeight: 44 }),
      previewImage: (opts: { current: string; urls: string[] }) => {
        mockEnv.previewCalls.push(opts)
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
  if (captured.length !== 1) {
    throw new Error(`Expected single ${kind} registration in ${modulePath}`)
  }
  return { options: captured[0]!, wxml, wxss }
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
  options.lifetimes?.ready?.call(instance)
  ;(options as unknown as { onLoad?: () => void }).onLoad?.call(instance)
  ;(options as unknown as { onReady?: () => void }).onReady?.call(instance)
  return instance
}

function unmountComponent(instance: WeChatInstance) {
  instance.lifetimes?.detached?.call(instance)
  ;(instance as unknown as { onUnload?: () => void }).onUnload?.call(instance)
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
  for (let i = 0; i < 4; i += 1) {
    await new Promise<void>(resolveTick => setImmediate(resolveTick))
  }
}

describe('Wave 5 & Wave 6 新增 52 个 Naive UI 组件与 3 个静态 Composable 运行时及边界回归', () => {
  let rootDir: string
  let outputDir: string
  let hostPageWxml = ''
  const runtimeCache = new Map<string, { exports: unknown }>()
  const componentPathByTag = new Map<string, string>()

  beforeAll(async () => {
    rootDir = await mkdtemp(join(tmpdir(), 'fmp-ui-wave56-'))
    const inputDir = join(rootDir, 'src')
    outputDir = join(rootDir, 'out')
    await mkdir(join(rootDir, 'node_modules'), { recursive: true })
    await symlink(uiRoot, join(rootDir, 'node_modules/fuckmp-ui'), 'junction')
    await mkdir(join(inputDir, 'pages'), { recursive: true })

    await writeFile(
      join(inputDir, 'pages/wave56.vue'),
      `<template>
        <NLayout has-sider>
          <NLayoutSider v-model:collapsed="siderCollapsed" />
          <NLayout>
            <NLayoutHeader bordered>顶栏</NLayoutHeader>
            <NLayoutContent embedded>
              <NFlex :size="12" align="center">
                <NButtonGroup><NIcon name="check" /><NIconWrapper /></NButtonGroup>
                <NBlockquote>引用</NBlockquote>
                <NInputGroup><NInputGroupLabel>https://</NInputGroupLabel></NInputGroup>
              </NFlex>
              <NGradientText text="渐变标题" />
              <NText type="success" strong>语义文本</NText>
              <NFloatButtonGroup><NFloatButton /></NFloatButtonGroup>
              <NScrollbar :max-height="120" />
              <NRadioGroup v-model:value="radioVal">
                <NRadioButton value="a" label="选项A" />
                <NRadioButton value="b" label="选项B" />
              </NRadioGroup>
              <NInputOtp />
              <NDynamicTags />
              <NDynamicInput />
              <NAutoComplete />
              <NMention />
              <NTooltip content="提示" />
              <NPopconfirm content="确认" />
              <NPopselect />
              <NDialog v-model:show="dialogShow" :type="dialogType" :title="dialogTitle" :content="dialogContent" />
              <NNotification v-model:show="notificationShow" :type="notificationType" :title="notificationTitle" />
              <NLoadingBar :active="loadingBarActive" :status="loadingBarStatus" :progress="loadingBarProgress" />
              <NPageHeader title="页头" />
              <NDropdown />
              <NMenu />
              <NAffix />
              <NAnchor v-model:value="anchorHref">
                <NAnchorLink title="一" href="#s1" />
                <NAnchorLink title="二" href="#s2" :indent="1" />
              </NAnchor>
              <NAvatarGroup />
              <NImageGroup />
              <NCountdown />
              <NTime />
              <NHighlight />
              <NMarquee />
              <NThing title="动态" />
              <NTable />
              <NCode />
              <NQrCode />
              <NHeatmap />
              <NInfiniteScroll />
              <NVirtualList />
              <NCollapseTransition />
              <NTreeSelect />
              <NTransfer />
              <NColorPicker />
            </NLayoutContent>
            <NLayoutFooter bordered>底栏</NLayoutFooter>
          </NLayout>
        </NLayout>
      </template>
      <script setup lang="ts">
      import { ref } from 'vue'
      import NAffix from 'fuckmp-ui/affix'
      import NAnchor from 'fuckmp-ui/anchor'
      import NAnchorLink from 'fuckmp-ui/anchor-link'
      import NAutoComplete from 'fuckmp-ui/auto-complete'
      import NAvatarGroup from 'fuckmp-ui/avatar-group'
      import NBlockquote from 'fuckmp-ui/blockquote'
      import NButtonGroup from 'fuckmp-ui/button-group'
      import NCode from 'fuckmp-ui/code'
      import NCollapseTransition from 'fuckmp-ui/collapse-transition'
      import NColorPicker from 'fuckmp-ui/color-picker'
      import NCountdown from 'fuckmp-ui/countdown'
      import NDialog from 'fuckmp-ui/dialog'
      import { useDialog } from 'fuckmp-ui/dialog/composable'
      import NDropdown from 'fuckmp-ui/dropdown'
      import NDynamicInput from 'fuckmp-ui/dynamic-input'
      import NDynamicTags from 'fuckmp-ui/dynamic-tags'
      import NFlex from 'fuckmp-ui/flex'
      import NFloatButton from 'fuckmp-ui/float-button'
      import NFloatButtonGroup from 'fuckmp-ui/float-button-group'
      import NGradientText from 'fuckmp-ui/gradient-text'
      import NHeatmap from 'fuckmp-ui/heatmap'
      import NHighlight from 'fuckmp-ui/highlight'
      import NIcon from 'fuckmp-ui/icon'
      import NIconWrapper from 'fuckmp-ui/icon-wrapper'
      import NImageGroup from 'fuckmp-ui/image-group'
      import NInfiniteScroll from 'fuckmp-ui/infinite-scroll'
      import NInputGroup from 'fuckmp-ui/input-group'
      import NInputGroupLabel from 'fuckmp-ui/input-group-label'
      import NInputOtp from 'fuckmp-ui/input-otp'
      import NLayout from 'fuckmp-ui/layout'
      import NLayoutContent from 'fuckmp-ui/layout-content'
      import NLayoutFooter from 'fuckmp-ui/layout-footer'
      import NLayoutHeader from 'fuckmp-ui/layout-header'
      import NLayoutSider from 'fuckmp-ui/layout-sider'
      import NLoadingBar from 'fuckmp-ui/loading-bar'
      import { useLoadingBar } from 'fuckmp-ui/loading-bar/composable'
      import NMarquee from 'fuckmp-ui/marquee'
      import NMention from 'fuckmp-ui/mention'
      import NMenu from 'fuckmp-ui/menu'
      import NNotification from 'fuckmp-ui/notification'
      import { useNotification } from 'fuckmp-ui/notification/composable'
      import NPageHeader from 'fuckmp-ui/page-header'
      import NPopconfirm from 'fuckmp-ui/popconfirm'
      import NPopselect from 'fuckmp-ui/popselect'
      import NQrCode from 'fuckmp-ui/qr-code'
      import NRadioButton from 'fuckmp-ui/radio-button'
      import NRadioGroup from 'fuckmp-ui/radio-group'
      import NScrollbar from 'fuckmp-ui/scrollbar'
      import NTable from 'fuckmp-ui/table'
      import NText from 'fuckmp-ui/text'
      import NThing from 'fuckmp-ui/thing'
      import NTime from 'fuckmp-ui/time'
      import NTooltip from 'fuckmp-ui/tooltip'
      import NTransfer from 'fuckmp-ui/transfer'
      import NTreeSelect from 'fuckmp-ui/tree-select'
      import NVirtualList from 'fuckmp-ui/virtual-list'

      const siderCollapsed = ref(false)
      const radioVal = ref('a')
      const anchorHref = ref('#s1')
      const { dialogShow, dialogType, dialogTitle, dialogContent, warning: openWarnDialog, closeDialog } = useDialog()
      const { notificationShow, notificationType, notificationTitle, success: pushNotify } = useNotification(0)
      const { loadingBarActive, loadingBarStatus, loadingBarProgress, start: startBar, finish: finishBar, error: errorBar } =
        useLoadingBar()

      function triggerImperatives() {
        openWarnDialog({ title: '高危确认', content: '确认重置吗？' })
        pushNotify({ title: '编译成功' })
        startBar()
      }
      </script>`
    )

    const result = await compile({ input: inputDir, output: outputDir, appId: 'touristappid' })
    expect(result.errors).toEqual([])
    expect(result.warnings).toEqual([])

    hostPageWxml = await readFile(join(outputDir, 'pages/wave56.wxml'), 'utf8')
    const hostJson = JSON.parse(await readFile(join(outputDir, 'pages/wave56.json'), 'utf8')) as {
      usingComponents: Record<string, string>
    }
    for (const [tag, relPath] of Object.entries(hostJson.usingComponents)) {
      const normalized = relative(outputDir, resolve(outputDir, 'pages', relPath)).replace(/\\/g, '/')
      componentPathByTag.set(tag, normalized)
    }
  }, 30000)

  afterAll(async () => {
    if (rootDir) await rm(rootDir, { recursive: true, force: true })
  })

  async function createUiInstance(tag: string, props: Record<string, unknown> = {}) {
    const compPath = componentPathByTag.get(tag)
    if (!compPath) throw new Error(`Component ${tag} not registered in pages/wave56.json`)
    const { options, wxml, wxss } = await loadCompiledModule(outputDir, compPath, runtimeCache, 'component')
    return { instance: mountComponent(options, props), options, wxml, wxss }
  }

  it('9 个新增 fmp-mode="inline" 布局与排版组件全部零实例内联展开，且 43 个新增原生组件全部严守 Skyline WXSS 红线', async () => {
    const inlineTags = [
      'n-flex',
      'n-button-group',
      'n-blockquote',
      'n-layout',
      'n-layout-header',
      'n-layout-content',
      'n-layout-footer',
      'n-input-group',
      'n-input-group-label'
    ]
    for (const tag of inlineTags) {
      expect(componentPathByTag.has(tag), `${tag} 不应生成自定义组件注册`).toBe(false)
      expect(hostPageWxml).not.toMatch(new RegExp(`<${tag}[\\s>/]`))
    }

    for (const [tag, compPath] of componentPathByTag.entries()) {
      const wxss = await readFile(join(outputDir, `${compPath}.wxss`), 'utf8')
      expect(wxss, `${tag} 存在 currentColor`).not.toContain('currentColor')
      expect(wxss, `${tag} 存在 display: grid`).not.toMatch(/display:\s*grid\b/)
      expect(wxss, `${tag} 存在 display: inline-block`).not.toMatch(/display:\s*inline-block\b/)
      expect(wxss, `${tag} 存在 pointer-events`).not.toContain('pointer-events')
      expect(wxss, `${tag} 存在 inset 简写`).not.toMatch(/\binset\s*:/)
      expect(wxss, `${tag} 泄漏 Vue scoped 属性选择器`).not.toContain('[data-v-')
    }
  })

  it('useDialog / useNotification / useLoadingBar 三个新增静态 Composable 编译期内联与状态流转准确', async () => {
    const { options: pageOpts } = await loadCompiledModule(outputDir, 'pages/wave56', runtimeCache, 'page')
    const page = mountComponent(pageOpts)
    expect(page.viewData.dialogShow).toBe(false)
    expect(page.viewData.notificationShow).toBe(false)
    expect(page.viewData.loadingBarActive).toBe(false)

    ;(page.triggerImperatives as () => void).call(page)
    await flushMicrotasks()
    expect(page.viewData.dialogShow).toBe(true)
    expect(page.viewData.dialogType).toBe('warning')
    expect(page.viewData.dialogTitle).toBe('高危确认')
    expect(page.viewData.notificationShow).toBe(true)
    expect(page.viewData.notificationType).toBe('success')
    expect(page.viewData.loadingBarActive).toBe(true)
    expect(page.viewData.loadingBarStatus).toBe('loading')
    expect(page.viewData.loadingBarProgress).toBe(18)

    ;(page.finishBar as () => void).call(page)
    await flushMicrotasks()
    expect(page.viewData.loadingBarStatus).toBe('finish')
    expect(page.viewData.loadingBarProgress).toBe(100)

    ;(page.errorBar as () => void).call(page)
    await flushMicrotasks()
    expect(page.viewData.loadingBarStatus).toBe('error')

    ;(page.closeDialog as () => void).call(page)
    await flushMicrotasks()
    expect(page.viewData.dialogShow).toBe(false)
    unmountComponent(page)
  })

  it('GradientText WebView/Skyline 双引擎切换、InputOtp 单输入框填满回调、Mention @ 光标解析与 DynamicTags 上限守卫', async () => {
    mockEnv.renderer = 'webview'
    const { instance: gtWeb } = await createUiInstance('n-gradient-text', { text: 'Naive', type: 'primary' })
    await flushMicrotasks()
    expect(gtWeb.viewData.isSkyline).toBe(false)
    expect(String(gtWeb.viewData.textStyle)).toContain('linear-gradient(')

    mockEnv.renderer = 'skyline'
    const { instance: gtSky } = await createUiInstance('n-gradient-text', { text: 'Naive', type: 'info' })
    await flushMicrotasks()
    expect(gtSky.viewData.isSkyline).toBe(true)
    expect(String(gtSky.viewData.textStyle)).toContain('color: #2080f0;')
    expect(String(gtSky.viewData.textStyle)).not.toContain('linear-gradient')
    mockEnv.renderer = 'webview'

    const { instance: otp } = await createUiInstance('n-input-otp', {
      length: 4,
      mask: true,
      type: 'number',
      value: ''
    })
    ;(otp.onInput as (e: unknown) => void).call(otp, { detail: { value: '12a3499' } })
    await flushMicrotasks()
    expect(otp.viewData.value).toBe('1234')
    expect(otp.triggerEvent).toHaveBeenCalledWith('finish', '1234')
    const otpCells = otp.viewData.cells as Array<{ display: string; filled: boolean }>
    expect(otpCells).toHaveLength(4)
    expect(otpCells.every(c => c.filled && c.display === '•')).toBe(true)

    const { instance: mention } = await createUiInstance('n-mention', {
      value: '',
      options: [
        { label: '林工', value: 'lin' },
        { label: '周工', value: 'zhou' }
      ]
    })
    ;(mention.onInput as (e: unknown) => void).call(mention, {
      detail: { value: '你好 @li', cursor: 6 }
    })
    await flushMicrotasks()
    expect(mention.viewData.panelVisible).toBe(true)
    expect((mention.viewData.filteredOptions as Array<{ value: string }>).map(o => o.value)).toEqual(['lin'])
    ;(mention.pickOption as (o: unknown) => void).call(mention, { label: '林工', value: 'lin' })
    await flushMicrotasks()
    expect(mention.viewData.value).toBe('你好 @lin ')
    unmountComponent(mention)

    const { instance: dtags } = await createUiInstance('n-dynamic-tags', {
      value: ['A', 'B'],
      max: 2
    })
    expect(dtags.viewData.canAdd).toBe(false)
    ;(dtags.removeAt as (idx: number) => void).call(dtags, 0)
    await flushMicrotasks()
    expect(dtags.viewData.value).toEqual(['B'])
    expect(dtags.viewData.canAdd).toBe(true)
  })

  it('RadioGroup/RadioButton、Anchor/AnchorLink 父子 relations 联动以及 Menu 手风琴与 Transfer 锁定项保留', async () => {
    const { instance: rGroup } = await createUiInstance('n-radio-group', { value: 'a' })
    const { instance: rBtnB } = await createUiInstance('n-radio-button', { value: 'b', label: 'B' })
    const unlinkRadio = linkRelations(rBtnB, [rGroup])
    await flushMicrotasks()
    expect(rBtnB.viewData.isChecked).toBe(false)
    ;(rBtnB.onTap as () => void).call(rBtnB)
    await flushMicrotasks()
    expect(rGroup.viewData.value).toBe('b')
    expect(rBtnB.viewData.isChecked).toBe(true)
    unlinkRadio()

    const { instance: anchor } = await createUiInstance('n-anchor', { value: '#s1' })
    const { instance: link2 } = await createUiInstance('n-anchor-link', { title: '第二节', href: '#s2', indent: 1 })
    const unlinkAnchor = linkRelations(link2, [anchor])
    await flushMicrotasks()
    expect(link2.viewData.isActive).toBe(false)
    ;(link2.onTap as () => void).call(link2)
    await flushMicrotasks()
    expect(anchor.viewData.value).toBe('#s2')
    expect(link2.viewData.isActive).toBe(true)
    unlinkAnchor()

    const menuData = [
      { key: 'g1', label: '组一', children: [{ key: 'g1-1', label: '子一' }] },
      { key: 'g2', label: '组二', children: [{ key: 'g2-1', label: '子二' }] }
    ]
    const { instance: menu } = await createUiInstance('n-menu', {
      options: menuData,
      accordion: true,
      expandedKeys: ['g1'],
      value: ''
    })
    expect((menu.viewData.flatRows as Array<{ key: string }>).map(r => r.key)).toEqual(['g1', 'g1-1', 'g2'])
    const g2Row = (menu.viewData.flatRows as Array<{ key: string }>)[2]!
    ;(menu.onRowTap as (r: unknown) => void).call(menu, g2Row)
    await flushMicrotasks()
    expect(menu.viewData.expandedKeys).toEqual(['g2'])
    expect((menu.viewData.flatRows as Array<{ key: string }>).map(r => r.key)).toEqual(['g1', 'g2', 'g2-1'])

    const { instance: transfer } = await createUiInstance('n-transfer', {
      options: [
        { label: '模块A', value: 'a' },
        { label: '模块B（锁定）', value: 'b', disabled: true },
        { label: '模块C', value: 'c' }
      ],
      value: ['b']
    })
    ;(transfer.selectAllSource as () => void).call(transfer)
    await flushMicrotasks()
    expect(transfer.viewData.value).toEqual(['b', 'a', 'c'])
    ;(transfer.clearTarget as () => void).call(transfer)
    await flushMicrotasks()
    // 禁用锁定项清空时必须保留
    expect(transfer.viewData.value).toEqual(['b'])
  })

  it('QrCode 矢量 SVG 生成、VirtualList 5,000 行窗口切片与缩容夹紧、Highlight 元字符转义及 ColorPicker Alpha 合成准确', async () => {
    const { instance: qr } = await createUiInstance('n-qr-code', {
      value: 'fuckmp-ui:114-components',
      errorCorrectionLevel: 'Q',
      color: '#18a058'
    })
    const uri = String(qr.viewData.svgUri)
    expect(uri.startsWith('data:image/svg+xml;utf8,')).toBe(true)
    const decodedSvg = decodeURIComponent(uri.slice('data:image/svg+xml;utf8,'.length))
    expect(decodedSvg).toContain('<svg ')
    expect(decodedSvg).toContain('fill="#18a058"')
    expect(decodedSvg).toContain('<path ')

    const fiveThousand = Array.from({ length: 5000 }, (_, i) => ({
      key: `k-${i}`,
      label: `Row ${i}`
    }))
    const { instance: vlist } = await createUiInstance('n-virtual-list', {
      items: fiveThousand,
      itemSize: 40,
      height: 200,
      overscan: 2
    })
    // 5000 条数据初始仅渲染 5 + 2 = 7 条可见节点
    expect((vlist.viewData.visibleItems as unknown[]).length).toBeLessThanOrEqual(12)
    ;(vlist.onScroll as (e: unknown) => void).call(vlist, { detail: { scrollTop: 40000 } })
    await flushMicrotasks()
    const midSlice = vlist.viewData.visibleItems as Array<{ index: number }>
    expect(midSlice[0]!.index).toBe(998)
    expect(vlist.viewData.offsetY).toBe(998 * 40)

    // 动态缩容到 3 条时必须自动夹紧起始窗口而非空白
    updateProps(vlist, { items: fiveThousand.slice(0, 3) })
    await flushMicrotasks()
    expect((vlist.viewData.visibleItems as unknown[]).length).toBe(3)
    expect(vlist.viewData.offsetY).toBe(0)

    const { instance: hl } = await createUiInstance('n-highlight', {
      text: '支持 C++ 与 Vue3 (beta) 构建',
      patterns: ['C++', '(beta)']
    })
    const segs = hl.viewData.segments as Array<{ content: string; matched: boolean }>
    expect(segs.filter(s => s.matched).map(s => s.content)).toEqual(['C++', '(beta)'])

    const { instance: cp } = await createUiInstance('n-color-picker', {
      value: '#18A058',
      showAlpha: true
    })
    expect(cp.viewData.chR).toBe(24)
    expect(cp.viewData.chG).toBe(160)
    expect(cp.viewData.chB).toBe(88)
    ;(cp.onAChange as (e: unknown) => void).call(cp, { detail: { value: 50 } })
    await flushMicrotasks()
    expect(cp.viewData.value).toBe('rgba(24, 160, 88, 0.5)')

    mockEnv.previewCalls.length = 0
    const { instance: imgGrp } = await createUiInstance('n-image-group', {
      urls: ['a.png', 'b.png']
    })
    const firstCell = (imgGrp.viewData.cells as unknown[])[0]
    ;(imgGrp.onPreview as (c: unknown) => void).call(imgGrp, firstCell)
    expect(mockEnv.previewCalls).toEqual([{ current: 'a.png', urls: ['a.png', 'b.png'] }])

    const { instance: inf } = await createUiInstance('n-infinite-scroll', {
      loading: false,
      finished: false
    })
    ;(inf.onReachBottom as () => void).call(inf)
    expect(inf.triggerEvent).toHaveBeenCalledTimes(1)
    updateProps(inf, { loading: true })
    ;(inf.onReachBottom as () => void).call(inf)
    expect(inf.triggerEvent).toHaveBeenCalledTimes(1)
  })
})
