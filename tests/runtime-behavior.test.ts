import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createContext, runInContext } from 'node:vm'
import { compile } from 'fuckmp'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

const uiRoot = fileURLToPath(new URL('../', import.meta.url))
const mockWxState = {
  nextChosenMedia: [] as string[],
  previewCalls: [] as Array<{ current: string; urls: string[] }>
}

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
): Promise<{ options: WeChatComponentOptions; wxml: string }> {
  const jsPath = join(outputDir, `${componentModulePath}.js`)
  const [js, wxml] = await Promise.all([
    readFile(jsPath, 'utf8'),
    readFile(join(outputDir, `${componentModulePath}.wxml`), 'utf8')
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
    module: runtimeModule,
    Behavior: (def: Record<string, unknown>) => ({ ...def }),
    Component: (opts: WeChatComponentOptions) => {
      componentCalls.push(opts)
    },
    wx: {
      nextTick: (cb: () => void) => queueMicrotask(cb),
      getWindowInfo: () => ({ statusBarHeight: 47, windowWidth: 390 }),
      getMenuButtonBoundingClientRect: () => ({ left: 296, width: 87, top: 51, height: 32 }),
      navigateBack: () => {},
      chooseMedia: (opts: { count: number; success: (res: { tempFiles: Array<{ tempFilePath: string }> }) => void }) => {
        const paths = mockWxState.nextChosenMedia.splice(0, opts.count)
        opts.success({ tempFiles: paths.map(tempFilePath => ({ tempFilePath })) })
      },
      previewImage: (opts: { current: string; urls: string[] }) => {
        mockWxState.previewCalls.push(opts)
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
  return { options: componentCalls[0]!, wxml }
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

describe('fuckmp-ui 原生组件运行时行为回归', () => {
  let rootDir: string
  let outputDir: string
  const runtimeCache = new Map<string, { exports: unknown }>()
  const componentPathByTag = new Map<string, string>()

  beforeAll(async () => {
    rootDir = await mkdtemp(join(tmpdir(), 'fmp-ui-runtime-'))
    const inputDir = join(rootDir, 'src')
    outputDir = join(rootDir, 'out')
    await mkdir(join(rootDir, 'node_modules'), { recursive: true })
    await symlink(uiRoot, join(rootDir, 'node_modules/fuckmp-ui'), 'junction')
    await mkdir(join(inputDir, 'pages'), { recursive: true })

    await writeFile(
      join(inputDir, 'pages/host.vue'),
      `<template>
        <view>
          <NAlert title="提示" closable />
          <NAvatar src="https://example.com/a.png" />
          <NBadge :value="5" />
          <NButton type="primary">确定</NButton>
          <NCheckboxGroup>
            <NCheckbox value="a" label="A" />
          </NCheckboxGroup>
          <NInput clearable show-count />
          <NProgress :percentage="50" />
          <NRadioGroup>
            <NRadio value="r1" label="R1" />
          </NRadioGroup>
          <NSwitch />
          <NTabs :options="tabs" />
          <NTag checkable closable>标签</NTag>
          <NNavBar title="订单" back-text="返回" />
          <NRate :count="5" clearable />
          <NInputNumber :min="0" :max="10" :step="0.5" :precision="1" />
          <NCollapse>
            <NCollapseItem title="第一项" name="one" />
          </NCollapse>
          <NModal title="确认" positive-text="确定" negative-text="取消" />
          <NSkeleton text :repeat="3" />
          <NForm>
            <NFormItem label="名称" path="name">
              <NSelect />
            </NFormItem>
          </NForm>
          <NSlider show-tooltip />
          <NDrawer title="详情" />
          <NResult status="success" title="完成" />
          <NList bordered>
            <NListItem title="条目" show-arrow />
          </NList>
          <NDatePicker clearable />
          <NTimePicker clearable show-seconds />
          <NCascader clearable />
          <NUpload />
          <NSteps>
            <NStep :index="1" title="首步" />
          </NSteps>
          <NPagination :page-count="10" />
          <NActionSheet title="操作" />
          <NMessage content="提示" closable />
        </view>
      </template>
      <script setup lang="ts">
      import { ref } from 'vue'
      import NActionSheet from 'fuckmp-ui/action-sheet'
      import NAlert from 'fuckmp-ui/alert'
      import NAvatar from 'fuckmp-ui/avatar'
      import NBadge from 'fuckmp-ui/badge'
      import NButton from 'fuckmp-ui/button'
      import NCascader from 'fuckmp-ui/cascader'
      import NCheckbox from 'fuckmp-ui/checkbox'
      import NCheckboxGroup from 'fuckmp-ui/checkbox-group'
      import NCollapse from 'fuckmp-ui/collapse'
      import NCollapseItem from 'fuckmp-ui/collapse-item'
      import NDatePicker from 'fuckmp-ui/date-picker'
      import NDrawer from 'fuckmp-ui/drawer'
      import NForm from 'fuckmp-ui/form'
      import NFormItem from 'fuckmp-ui/form-item'
      import NInput from 'fuckmp-ui/input'
      import NInputNumber from 'fuckmp-ui/input-number'
      import NList from 'fuckmp-ui/list'
      import NListItem from 'fuckmp-ui/list-item'
      import NMessage from 'fuckmp-ui/message'
      import NModal from 'fuckmp-ui/modal'
      import NNavBar from 'fuckmp-ui/nav-bar'
      import NPagination from 'fuckmp-ui/pagination'
      import NProgress from 'fuckmp-ui/progress'
      import NRadio from 'fuckmp-ui/radio'
      import NRadioGroup from 'fuckmp-ui/radio-group'
      import NRate from 'fuckmp-ui/rate'
      import NResult from 'fuckmp-ui/result'
      import NSelect from 'fuckmp-ui/select'
      import NSkeleton from 'fuckmp-ui/skeleton'
      import NSlider from 'fuckmp-ui/slider'
      import NStep from 'fuckmp-ui/step'
      import NSteps from 'fuckmp-ui/steps'
      import NSwitch from 'fuckmp-ui/switch'
      import NTabs from 'fuckmp-ui/tabs'
      import NTag from 'fuckmp-ui/tag'
      import NTimePicker from 'fuckmp-ui/time-picker'
      import NUpload from 'fuckmp-ui/upload'

      const tabs = ref([
        { name: 'one', tab: '第一项' },
        { name: 'two', tab: '第二项' }
      ])
      </script>`
    )

    const result = await compile({ input: inputDir, output: outputDir, appId: 'touristappid' })
    expect(result.errors).toEqual([])

    const hostJson = JSON.parse(await readFile(join(outputDir, 'pages/host.json'), 'utf8')) as {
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
    if (!compPath) throw new Error(`Component ${tag} not registered in pages/host.json`)
    const { options, wxml } = await loadCompiledComponent(outputDir, compPath, runtimeCache)
    return { instance: mountComponent(options, props), options, wxml }
  }

  it('Button 在正常态触发 click，在 disabled 或 loading 态阻断事件派发', async () => {
    const { instance } = await createUiInstance('n-button', { type: 'primary' })
    const tap = instance.handleClick as (e: unknown) => void
    tap.call(instance, { type: 'tap' })
    expect(instance.triggerEvent).toHaveBeenCalledTimes(1)
    expect(instance.triggerEvent).toHaveBeenLastCalledWith('click', { type: 'tap' })

    updateProps(instance, { disabled: true })
    tap.call(instance, { type: 'tap' })
    expect(instance.triggerEvent).toHaveBeenCalledTimes(1)

    updateProps(instance, { disabled: false, loading: true })
    tap.call(instance, { type: 'tap' })
    expect(instance.triggerEvent).toHaveBeenCalledTimes(1)
  })

  it('Switch、Tabs、Alert 与 Tag 的双向绑定、关闭与禁用守卫符合预期', async () => {
    // Switch
    const { instance: sw } = await createUiInstance('n-switch', { value: false })
    const toggle = sw.toggle as () => void
    toggle.call(sw)
    await flushMicrotasks()
    expect(sw.viewData.value).toBe(true)
    expect(sw.triggerEvent).toHaveBeenCalledWith('update:value', true)

    updateProps(sw, { loading: true })
    toggle.call(sw)
    await flushMicrotasks()
    expect(sw.viewData.value).toBe(true)

    // Tabs
    const { instance: tabs } = await createUiInstance('n-tabs', {
      value: 'one',
      options: [
        { name: 'one', tab: '一' },
        { name: 'two', tab: '二' }
      ]
    })
    ;(tabs.select as (name: string) => void).call(tabs, 'two')
    await flushMicrotasks()
    expect(tabs.viewData.value).toBe('two')
    expect(tabs.triggerEvent).toHaveBeenCalledWith('update:value', 'two')

    // Alert
    const { instance: alert } = await createUiInstance('n-alert', { type: 'success', closable: true })
    expect(alert.viewData.visible).toBe(true)
    expect(alert.viewData.glyph).toBe('✓')
    updateProps(alert, { type: 'error' })
    await flushMicrotasks()
    expect(alert.viewData.glyph).toBe('×')
    ;(alert.onClose as () => void).call(alert)
    await flushMicrotasks()
    expect(alert.viewData.visible).toBe(false)
    expect(alert.triggerEvent).toHaveBeenCalledWith('close')

    // Tag
    const { instance: tag } = await createUiInstance('n-tag', {
      checkable: true,
      closable: true,
      checked: false
    })
    ;(tag.onTap as () => void).call(tag)
    await flushMicrotasks()
    expect(tag.viewData.checked).toBe(true)
    expect(tag.triggerEvent).toHaveBeenCalledWith('update:checked', true)
    expect(tag.triggerEvent).toHaveBeenCalledWith('click')

    ;(tag.onClose as () => void).call(tag)
    expect(tag.triggerEvent).toHaveBeenCalledWith('close')

    const callCountBeforeDisable = tag.triggerEvent.mock.calls.length
    updateProps(tag, { disabled: true })
    ;(tag.onTap as () => void).call(tag)
    ;(tag.onClose as () => void).call(tag)
    expect(tag.triggerEvent.mock.calls.length).toBe(callCountBeforeDisable)
  })

  it('Input 支持焦点状态、输入计数、清空按钮显隐与清空后重聚焦', async () => {
    const { instance: input } = await createUiInstance('n-input', {
      value: 'hi',
      clearable: true,
      showCount: true,
      maxlength: 20
    })

    expect(input.viewData.showClear).toBe(false)
    expect(input.viewData.countText).toBe('2 / 20')

    ;(input.onFocus as () => void).call(input)
    await flushMicrotasks()
    expect(input.viewData.focused).toBe(true)
    expect(input.viewData.showClear).toBe(true)

    ;(input.onInput as (e: { detail: { value: string } }) => void).call(input, {
      detail: { value: 'hello' }
    })
    await flushMicrotasks()
    expect(input.viewData.value).toBe('hello')
    expect(input.viewData.countText).toBe('5 / 20')
    expect(input.triggerEvent).toHaveBeenCalledWith('update:value', 'hello')

    ;(input.onClearStart as () => void).call(input)
    await flushMicrotasks()
    expect(input.viewData.clearing).toBe(true)
    ;(input.onClearCancel as () => void).call(input)
    await flushMicrotasks()
    expect(input.viewData.clearing).toBe(false)

    ;(input.clear as () => void).call(input)
    await flushMicrotasks()
    expect(input.viewData.value).toBe('')
    expect(input.viewData.showClear).toBe(false)
    expect(input.viewData.focusRequested).toBe(true)
    expect(input.triggerEvent).toHaveBeenCalledWith('clear')

    ;(input.onBlur as () => void).call(input)
    await flushMicrotasks()
    expect(input.viewData.focused).toBe(false)
    expect(input.viewData.focusRequested).toBe(false)
  })

  it('Avatar、Badge 与 Progress 的派生属性随外部 properties 更新精准重算', async () => {
    const { instance: avatar } = await createUiInstance('n-avatar', { size: 'small' })
    expect(avatar.viewData.sizePx).toBe('28px')
    updateProps(avatar, { size: 52 })
    await flushMicrotasks()
    expect(avatar.viewData.sizePx).toBe('52px')

    const { instance: badge } = await createUiInstance('n-badge', { value: 0, max: 99, showZero: false })
    expect(badge.viewData.visible).toBe(false)
    updateProps(badge, { showZero: true })
    await flushMicrotasks()
    expect(badge.viewData.visible).toBe(true)
    expect(badge.viewData.display).toBe('0')
    updateProps(badge, { value: 128 })
    await flushMicrotasks()
    expect(badge.viewData.display).toBe('99+')

    const { instance: progress } = await createUiInstance('n-progress', { percentage: -20 })
    expect(progress.viewData.clamped).toBe(0)
    updateProps(progress, { percentage: 68 })
    await flushMicrotasks()
    expect(progress.viewData.clamped).toBe(68)
    updateProps(progress, { percentage: 180 })
    await flushMicrotasks()
    expect(progress.viewData.clamped).toBe(100)
  })

  it('CheckboxGroup/Checkbox 与 RadioGroup/Radio 通过原生 relations 同步选中与禁用状态', async () => {
    const { instance: cbGroup } = await createUiInstance('n-checkbox-group', { value: ['a'] })
    const { instance: cbA } = await createUiInstance('n-checkbox', { value: 'a', label: 'A' })
    const { instance: cbB } = await createUiInstance('n-checkbox', { value: 'b', label: 'B' })
    const unlinkA = linkRelations(cbA, [cbGroup])
    const unlinkB = linkRelations(cbB, [cbGroup])
    await flushMicrotasks()

    expect(cbA.viewData.isChecked).toBe(true)
    expect(cbB.viewData.isChecked).toBe(false)

    ;(cbB.onTap as () => void).call(cbB)
    await flushMicrotasks()
    expect(cbGroup.viewData.value).toEqual(['a', 'b'])
    expect(cbB.viewData.isChecked).toBe(true)
    expect(cbGroup.triggerEvent).toHaveBeenLastCalledWith('update:value', ['a', 'b'])

    ;(cbA.onTap as () => void).call(cbA)
    await flushMicrotasks()
    expect(cbGroup.viewData.value).toEqual(['b'])
    expect(cbA.viewData.isChecked).toBe(false)

    updateProps(cbGroup, { disabled: true })
    await flushMicrotasks()
    expect(cbB.viewData.isDisabled).toBe(true)
    ;(cbB.onTap as () => void).call(cbB)
    await flushMicrotasks()
    expect(cbGroup.viewData.value).toEqual(['b'])

    unlinkA()
    unlinkB()

    // RadioGroup + Radio
    const { instance: radioGroup } = await createUiInstance('n-radio-group', { value: 'r1' })
    const { instance: radio1 } = await createUiInstance('n-radio', { value: 'r1', label: 'R1' })
    const { instance: radio2 } = await createUiInstance('n-radio', { value: 'r2', label: 'R2' })
    const unlinkR1 = linkRelations(radio1, [radioGroup])
    const unlinkR2 = linkRelations(radio2, [radioGroup])
    await flushMicrotasks()

    expect(radio1.viewData.isChecked).toBe(true)
    expect(radio2.viewData.isChecked).toBe(false)

    ;(radio2.onTap as () => void).call(radio2)
    await flushMicrotasks()
    expect(radioGroup.viewData.value).toBe('r2')
    expect(radio1.viewData.isChecked).toBe(false)
    expect(radio2.viewData.isChecked).toBe(true)
    expect(radioGroup.triggerEvent).toHaveBeenLastCalledWith('update:value', 'r2')

    unlinkR1()
    unlinkR2()
  })

  it('Wave 1 新增 NavBar、Rate、InputNumber、Collapse/CollapseItem、Modal 与 Skeleton 原生行为符合预期', async () => {
    // 1) NavBar 安全区与胶囊宽度计算 + back 事件
    const { instance: nav, options: navOpts } = await createUiInstance('n-nav-bar', {
      title: '详情',
      safeAreaInsetTop: true,
      capsulePadding: true
    })
    navOpts.lifetimes?.ready?.call(nav)
    await flushMicrotasks()
    expect(nav.viewData.statusBarHeight).toBe(47)
    expect(nav.viewData.capsuleWidth).toBe(102)
    expect(nav.viewData.barPaddingStyle).toBe('padding-top: 47px;')
    expect(nav.viewData.rightStyle).toBe('padding-right: 102px;')
    ;(nav.onBack as () => void).call(nav)
    expect(nav.triggerEvent).toHaveBeenCalledWith('back')

    // 2) Rate 1..N 动态星级点选、再次点击清零与只读/禁用守卫
    const { instance: rate, wxml: rateWxml } = await createUiInstance('n-rate', {
      value: 0,
      count: 5,
      clearable: true
    })
    expect(rateWxml).toContain('wxsH.range(count)')
    const selectStar = rate.selectStar as (event: unknown) => void
    selectStar.call(rate, { currentTarget: { dataset: { arg0: 4, fmpArgs: 'n' } } })
    await flushMicrotasks()
    expect(rate.viewData.value).toBe(4)
    expect(rate.triggerEvent).toHaveBeenLastCalledWith('update:value', 4)
    selectStar.call(rate, { currentTarget: { dataset: { arg0: 4, fmpArgs: 'n' } } })
    await flushMicrotasks()
    expect(rate.viewData.value).toBe(0)
    updateProps(rate, { readonly: true })
    selectStar.call(rate, { currentTarget: { dataset: { arg0: 3, fmpArgs: 'n' } } })
    await flushMicrotasks()
    expect(rate.viewData.value).toBe(0)

    // 3) InputNumber 浮点步进精度、上下界钳制与输入失焦规整
    const { instance: stepper } = await createUiInstance('n-input-number', {
      value: 0.1,
      min: 0,
      max: 1,
      step: 0.2,
      precision: 1
    })
    expect(stepper.viewData.displayValue).toBe('0.1')
    ;(stepper.increase as () => void).call(stepper)
    await flushMicrotasks()
    expect(stepper.viewData.value).toBe(0.3)
    expect(stepper.viewData.displayValue).toBe('0.3')
    ;(stepper.onInput as (e: { detail: { value: string } }) => void).call(stepper, { detail: { value: '9.9' } })
    ;(stepper.onBlur as () => void).call(stepper)
    await flushMicrotasks()
    expect(stepper.viewData.value).toBe(1)
    expect(stepper.viewData.canIncrease).toBe(false)
    ;(stepper.decrease as () => void).call(stepper)
    await flushMicrotasks()
    expect(stepper.viewData.value).toBe(0.8)

    // 4) Collapse + CollapseItem 原生 relations 多开、手风琴单开与独立降级
    const { instance: collapse } = await createUiInstance('n-collapse', {
      expandedNames: ['a'],
      accordion: false
    })
    const { instance: itemA } = await createUiInstance('n-collapse-item', { name: 'a', title: 'A' })
    const { instance: itemB } = await createUiInstance('n-collapse-item', { name: 'b', title: 'B' })
    const unlinkItemA = linkRelations(itemA, [collapse])
    const unlinkItemB = linkRelations(itemB, [collapse])
    await flushMicrotasks()
    expect(itemA.viewData.isExpanded).toBe(true)
    expect(itemB.viewData.isExpanded).toBe(false)

    ;(itemB.onHeaderTap as () => void).call(itemB)
    await flushMicrotasks()
    expect(collapse.viewData.expandedNames).toEqual(['a', 'b'])
    expect(itemB.viewData.isExpanded).toBe(true)
    expect(collapse.triggerEvent).toHaveBeenCalledWith('itemHeaderClick', { name: 'b', expanded: true })

    updateProps(collapse, { accordion: true })
    ;(itemA.onHeaderTap as () => void).call(itemA)
    await flushMicrotasks()
    expect(collapse.viewData.expandedNames).toEqual([])
    ;(itemB.onHeaderTap as () => void).call(itemB)
    await flushMicrotasks()
    expect(collapse.viewData.expandedNames).toEqual(['b'])
    ;(itemA.onHeaderTap as () => void).call(itemA)
    await flushMicrotasks()
    expect(collapse.viewData.expandedNames).toEqual(['a'])
    expect(itemA.viewData.isExpanded).toBe(true)
    expect(itemB.viewData.isExpanded).toBe(false)
    unlinkItemA()
    unlinkItemB()

    // 5) Modal 受控显隐、遮罩关闭守卫与确认/取消事件
    const { instance: modal, wxml: modalWxml } = await createUiInstance('n-modal', {
      show: true,
      maskClosable: false,
      positiveText: '确定',
      negativeText: '取消'
    })
    expect(modalWxml).toContain('<page-container')
    ;(modal.onMaskClick as () => void).call(modal)
    await flushMicrotasks()
    expect(modal.viewData.show).toBe(true)
    expect(modal.triggerEvent).toHaveBeenCalledWith('maskClick')
    ;(modal.handlePositive as () => void).call(modal)
    await flushMicrotasks()
    expect(modal.viewData.show).toBe(false)
    expect(modal.triggerEvent).toHaveBeenCalledWith('positiveClick')
    expect(modal.triggerEvent).toHaveBeenCalledWith('update:show', false)

    // 6) Skeleton 重复行数钳制与圆形宽高派生
    const { instance: skel, wxml: skelWxml } = await createUiInstance('n-skeleton', {
      text: true,
      repeat: 3.8,
      circle: true,
      width: '48px'
    })
    expect(skelWxml).toContain('wxsH.range(repeatCount)')
    expect(skel.viewData.repeatCount).toBe(3)
    expect(skel.viewData.blockStyle).toBe('width: 48px; height: 48px;')
  })

  it('Wave 2 新增 Form/FormItem 三层级联校验、Select 单多选、Slider、Drawer、Result 与 List/ListItem 行为符合预期', async () => {
    const { instance: form, options: formOpts } = await createUiInstance('n-form', {
      model: { appName: 'a', env: null },
      rules: {
        appName: { required: true, min: 2, message: '名称至少 2 个字符' },
        env: { required: true, message: '请选择环境' }
      },
      size: 'large',
      labelPlacement: 'left',
      disabled: false
    })
    const { instance: itemName, options: itemNameOpts } = await createUiInstance('n-form-item', {
      label: '名称',
      path: 'appName'
    })
    const { instance: itemEnv, options: itemEnvOpts } = await createUiInstance('n-form-item', {
      label: '环境',
      path: 'env'
    })
    const { instance: nameInput } = await createUiInstance('n-input', { value: 'a' })
    const { instance: envSelect } = await createUiInstance('n-select', {
      value: null,
      clearable: true,
      options: [
        { label: '体验版', value: 'staging' },
        { label: '正式版', value: 'prod' },
        { label: '锁定环境', value: 'locked', disabled: true }
      ]
    })

    const unlinkNameInput = linkRelations(nameInput, [itemName, form])
    const unlinkEnvSelect = linkRelations(envSelect, [itemEnv, form])
    const unlinkItemName = linkRelations(itemName, [form])
    const unlinkItemEnv = linkRelations(itemEnv, [form])

    itemNameOpts.lifetimes?.ready?.call(itemName)
    itemEnvOpts.lifetimes?.ready?.call(itemEnv)
    formOpts.lifetimes?.ready?.call(form)
    await flushMicrotasks()

    expect(nameInput.viewData.mergedSize).toBe('large')
    expect(envSelect.viewData.mergedSize).toBe('large')

    updateProps(form, { disabled: true })
    expect(nameInput.data.isDisabled).toBe(true)
    expect(envSelect.data.isDisabled).toBe(true)
    await flushMicrotasks()
    expect(nameInput.viewData.isDisabled).toBe(true)
    expect(envSelect.viewData.isDisabled).toBe(true)
    updateProps(form, { disabled: false })
    await flushMicrotasks()
    expect(nameInput.viewData.isDisabled).toBe(false)

    const exportedForm = formOpts.export!.call(form) as {
      validate: () => Promise<{ valid: boolean; errors: Array<{ path: string; message: string }> }>
      restoreValidation: () => void
    }
    const firstCheck = await exportedForm.validate()
    await flushMicrotasks()
    expect(firstCheck.valid).toBe(false)
    expect(firstCheck.errors).toEqual([
      { path: 'appName', message: '名称至少 2 个字符' },
      { path: 'env', message: '请选择环境' }
    ])
    expect(nameInput.viewData.mergedStatus).toBe('error')
    expect(envSelect.viewData.mergedStatus).toBe('error')

    const chooseOption = envSelect.chooseOption as (event: unknown) => void
    chooseOption.call(envSelect, { currentTarget: { dataset: { arg0: 'locked', fmpArgs: 's' } } })
    expect(envSelect.viewData.value).toBeNull()

    updateProps(form, { model: { appName: 'FuckMP', env: 'prod' } })
    chooseOption.call(envSelect, { currentTarget: { dataset: { arg0: 'prod', fmpArgs: 's' } } })
    await flushMicrotasks()
    expect(envSelect.viewData.value).toBe('prod')
    expect(envSelect.viewData.displayLabel).toBe('正式版')
    expect(envSelect.viewData.mergedStatus).toBe('')

    const secondCheck = await exportedForm.validate()
    await flushMicrotasks()
    expect(secondCheck).toEqual({ valid: true, errors: [] })
    expect(nameInput.viewData.mergedStatus).toBe('')

    const { instance: multiSelect } = await createUiInstance('n-select', {
      multiple: true,
      clearable: true,
      value: ['wxml'],
      options: [
        { label: 'WXML', value: 'wxml' },
        { label: 'WXS', value: 'wxs' }
      ]
    })
    ;(multiSelect.chooseOption as (e: unknown) => void).call(multiSelect, {
      currentTarget: { dataset: { arg0: 'wxs', fmpArgs: 's' } }
    })
    await flushMicrotasks()
    expect(multiSelect.viewData.value).toEqual(['wxml', 'wxs'])
    ;(multiSelect.clearSelection as () => void).call(multiSelect)
    await flushMicrotasks()
    expect(multiSelect.viewData.value).toEqual([])
    expect(multiSelect.triggerEvent).toHaveBeenCalledWith('clear')

    const { instance: slider } = await createUiInstance('n-slider', {
      min: 10,
      max: 90,
      value: 20,
      showTooltip: true
    })
    ;(slider.onSliding as (e: { detail: { value: number } }) => void).call(slider, { detail: { value: 65 } })
    await flushMicrotasks()
    expect(slider.viewData.dragging).toBe(true)
    expect(slider.viewData.value).toBe(65)
    ;(slider.onSlideChange as (e: { detail: { value: number } }) => void).call(slider, { detail: { value: 120 } })
    await flushMicrotasks()
    expect(slider.viewData.dragging).toBe(false)
    expect(slider.viewData.value).toBe(90)
    expect(slider.triggerEvent).toHaveBeenCalledWith('change', 90)

    const { instance: drawer } = await createUiInstance('n-drawer', {
      show: true,
      placement: 'left',
      width: 240,
      maskClosable: false
    })
    expect(drawer.viewData.containerPosition).toBe('center')
    expect(drawer.viewData.panelStyle).toBe('width: 240px; height: 100vh;')
    ;(drawer.onMaskTap as () => void).call(drawer)
    expect(drawer.viewData.show).toBe(true)
    ;(drawer.closeDrawer as () => void).call(drawer)
    await flushMicrotasks()
    expect(drawer.viewData.show).toBe(false)
    expect(drawer.triggerEvent).toHaveBeenCalledWith('close')

    const { instance: result } = await createUiInstance('n-result', { status: '404', title: '未找到' })
    expect(result.viewData.isHttpCode).toBe(true)
    expect(result.viewData.tone).toBe('info')
    expect(result.viewData.glyphText).toBe('404')
    updateProps(result, { status: '500' })
    await flushMicrotasks()
    expect(result.viewData.tone).toBe('error')

    const { instance: list } = await createUiInstance('n-list', {
      bordered: true,
      clickable: true,
      showDivider: false
    })
    const { instance: listItem } = await createUiInstance('n-list-item', { title: '首项' })
    const unlinkListItem = linkRelations(listItem, [list])
    await flushMicrotasks()
    expect(listItem.viewData.hasDivider).toBe(false)
    expect(listItem.viewData.isInteractive).toBe(true)
    ;(listItem.onItemTap as (e: unknown) => void).call(listItem, { type: 'tap' })
    expect(listItem.triggerEvent).toHaveBeenCalledTimes(1)
    updateProps(listItem, { disabled: true })
    ;(listItem.onItemTap as (e: unknown) => void).call(listItem, { type: 'tap' })
    expect(listItem.triggerEvent).toHaveBeenCalledTimes(1)

    unlinkListItem()
    unlinkNameInput()
    unlinkEnvSelect()
    unlinkItemName()
    unlinkItemEnv()
  })

  it('Wave 3 新增 DatePicker、TimePicker、Cascader、Upload、Steps/Step、Pagination、ActionSheet 与 Message 行为符合预期', async () => {
    // 1) DatePicker <picker-view v-model> 原生双绑、闰年天数自适应与确认/清空
    const { instance: datePicker, wxml: dateWxml } = await createUiInstance('n-date-picker', {
      minYear: 2020,
      maxYear: 2030,
      value: '2024-02-15',
      clearable: true
    })
    expect(dateWxml).toContain('bindchange="_handlePicker_pickerIndices"')
    ;(datePicker.openSheet as () => void).call(datePicker)
    await flushMicrotasks()
    expect(datePicker.viewData.show).toBe(true)
    expect(datePicker.viewData.pickerIndices).toEqual([4, 1, 14])
    expect((datePicker.viewData.dayColumns as string[]).length).toBe(29)

    ;(datePicker._handlePicker_pickerIndices as (e: { detail: { value: number[] } }) => void).call(datePicker, {
      detail: { value: [5, 1, 28] }
    })
    await flushMicrotasks()
    expect((datePicker.viewData.dayColumns as string[]).length).toBe(28)
    ;(datePicker.confirmSelection as () => void).call(datePicker)
    await flushMicrotasks()
    expect(datePicker.viewData.value).toBe('2025-02-28')
    expect(datePicker.viewData.show).toBe(false)
    expect(datePicker.triggerEvent).toHaveBeenCalledWith('confirm', '2025-02-28')
    ;(datePicker.clearValue as () => void).call(datePicker)
    await flushMicrotasks()
    expect(datePicker.viewData.value).toBeNull()

    // 2) TimePicker 步进列生成与带秒格式写回
    const { instance: timePicker, wxml: timeWxml } = await createUiInstance('n-time-picker', {
      showSeconds: true,
      hourStep: 2,
      minuteStep: 15,
      secondStep: 30,
      value: '08:15:00',
      clearable: true
    })
    expect(timeWxml).toContain('bindchange="_handlePicker_pickerIndices"')
    ;(timePicker.openSheet as () => void).call(timePicker)
    await flushMicrotasks()
    expect(timePicker.viewData.pickerIndices).toEqual([4, 1, 0])
    ;(timePicker._handlePicker_pickerIndices as (e: { detail: { value: number[] } }) => void).call(timePicker, {
      detail: { value: [5, 2, 1] }
    })
    ;(timePicker.confirmSelection as () => void).call(timePicker)
    await flushMicrotasks()
    expect(timePicker.viewData.value).toBe('10:30:30')

    // 3) Cascader WXS join 降级、多级钻取、禁用拦截与清空
    const { instance: cascader, wxml: cascaderWxml } = await createUiInstance('n-cascader', {
      value: null,
      clearable: true,
      options: [
        {
          label: '华南',
          value: 'south',
          children: [
            { label: '广州节点', value: 'gz' },
            { label: '维护节点', value: 'maint', disabled: true }
          ]
        }
      ]
    })
    expect(cascaderWxml).toContain('wxsH.join(selectedLabels, separatorText)')
    ;(cascader.openSheet as () => void).call(cascader)
    await flushMicrotasks()
    ;(cascader.selectNode as (val: string) => void).call(cascader, 'south')
    await flushMicrotasks()
    expect(cascader.viewData.activeLevel).toBe(1)
    expect(cascader.viewData.show).toBe(true)
    ;(cascader.selectNode as (val: string) => void).call(cascader, 'maint')
    await flushMicrotasks()
    expect(cascader.viewData.value).toBeNull()
    ;(cascader.selectNode as (val: string) => void).call(cascader, 'gz')
    await flushMicrotasks()
    expect(cascader.viewData.value).toBe('gz')
    expect(cascader.viewData.selectedLabels).toEqual(['华南', '广州节点'])
    expect(cascader.viewData.show).toBe(false)
    ;(cascader.clearValue as () => void).call(cascader)
    await flushMicrotasks()
    expect(cascader.viewData.value).toBeNull()

    // 4) Upload WXS trim+slice 链式降级、配额上限、预览与删除
    const { instance: upload, wxml: uploadWxml } = await createUiInstance('n-upload', {
      max: 2,
      fileList: [{ id: 'u1', name: '  architecture-spec.png  ', url: 'https://example.com/1.png', status: 'finished' }]
    })
    expect(uploadWxml).toContain('wxsH.slice(wxsH.trim(item.name), -12)')
    mockWxState.nextChosenMedia = ['wxfile://tmp/2.png', 'wxfile://tmp/3.png']
    ;(upload.chooseFiles as () => void).call(upload)
    await flushMicrotasks()
    expect((upload.viewData.fileList as unknown[]).length).toBe(2)
    expect(upload.viewData.canAddMore).toBe(false)
    ;(upload.chooseFiles as () => void).call(upload)
    expect(upload.triggerEvent).toHaveBeenCalledWith('oversize', 2)

    mockWxState.previewCalls.length = 0
    ;(upload.previewFile as (idx: number) => void).call(upload, 0)
    expect(mockWxState.previewCalls).toHaveLength(1)
    expect(mockWxState.previewCalls[0]!.urls).toEqual(['https://example.com/1.png', 'wxfile://tmp/2.png'])
    ;(upload.removeAt as (idx: number) => void).call(upload, 0)
    await flushMicrotasks()
    expect((upload.viewData.fileList as unknown[]).length).toBe(1)
    expect(upload.viewData.canAddMore).toBe(true)

    // 5) Steps + Step 原生 relations 状态流转与点击切换
    const { instance: steps } = await createUiInstance('n-steps', { current: 2, status: 'process' })
    const { instance: step1 } = await createUiInstance('n-step', { index: 1, title: '一', clickable: true })
    const { instance: step2 } = await createUiInstance('n-step', { index: 2, title: '二', clickable: true })
    const { instance: step3 } = await createUiInstance('n-step', { index: 3, title: '三', clickable: true, last: true })
    const unlinkS1 = linkRelations(step1, [steps])
    const unlinkS2 = linkRelations(step2, [steps])
    const unlinkS3 = linkRelations(step3, [steps])
    await flushMicrotasks()
    expect(step1.viewData.resolvedStatus).toBe('finish')
    expect(step1.viewData.indicatorText).toBe('✓')
    expect(step2.viewData.resolvedStatus).toBe('process')
    expect(step3.viewData.resolvedStatus).toBe('wait')
    ;(step3.onStepTap as () => void).call(step3)
    await flushMicrotasks()
    expect(steps.viewData.current).toBe(3)
    expect(step2.viewData.resolvedStatus).toBe('finish')
    updateProps(steps, { status: 'error' })
    await flushMicrotasks()
    expect(step3.viewData.resolvedStatus).toBe('error')
    expect(step3.viewData.indicatorText).toBe('×')
    unlinkS1()
    unlinkS2()
    unlinkS3()

    // 6) Pagination 仅传 pageCount 与传 itemCount 两种模式、省略号窗口折叠与翻页守卫
    const { instance: countOnlyPager } = await createUiInstance('n-pagination', {
      page: 4,
      pageCount: 12,
      pageSlot: 5
    })
    expect(countOnlyPager.viewData.totalPages).toBe(12)
    expect(countOnlyPager.viewData.canNext).toBe(true)
    ;(countOnlyPager.nextPage as () => void).call(countOnlyPager)
    await flushMicrotasks()
    expect(countOnlyPager.viewData.page).toBe(5)

    const { instance: pager } = await createUiInstance('n-pagination', {
      page: 5,
      itemCount: 95,
      pageSize: 10,
      pageSlot: 5
    })
    expect(pager.viewData.totalPages).toBe(10)
    const labels = (pager.viewData.pageEntries as Array<{ label: string }>).map(item => item.label)
    expect(labels).toEqual(['1', '…', '4', '5', '6', '…', '10'])
    ;(pager.nextPage as () => void).call(pager)
    await flushMicrotasks()
    expect(pager.viewData.page).toBe(6)
    ;(pager.goToPage as (p: number) => void).call(pager, 99)
    await flushMicrotasks()
    expect(pager.viewData.page).toBe(10)
    expect(pager.viewData.canNext).toBe(false)

    // 7) ActionSheet 动作派发、禁用守卫与取消关闭
    const { instance: sheet } = await createUiInstance('n-action-sheet', {
      show: true,
      maskClosable: false,
      options: [
        { label: '导出', key: 'export', type: 'primary' },
        { label: '锁定项', key: 'locked', disabled: true }
      ]
    })
    ;(sheet.onMaskTap as () => void).call(sheet)
    expect(sheet.viewData.show).toBe(true)
    ;(sheet.selectOption as (k: string) => void).call(sheet, 'locked')
    expect(sheet.viewData.show).toBe(true)
    ;(sheet.selectOption as (k: string) => void).call(sheet, 'export')
    await flushMicrotasks()
    expect(sheet.viewData.show).toBe(false)
    expect(sheet.triggerEvent).toHaveBeenCalledWith('select', {
      key: 'export',
      option: { label: '导出', key: 'export', type: 'primary' }
    })

    // 8) Message 状态栏顶部偏移、类型徽标与手动关闭
    const { instance: msg, options: msgOpts } = await createUiInstance('n-message', {
      show: true,
      type: 'success',
      content: '保存成功',
      closable: true,
      topOffset: 12
    })
    msgOpts.lifetimes?.ready?.call(msg)
    await flushMicrotasks()
    expect(msg.viewData.glyph).toBe('✓')
    expect(msg.viewData.hostPositionStyle).toBe('top: 103px;')
    ;(msg.handleClose as () => void).call(msg)
    await flushMicrotasks()
    expect(msg.viewData.show).toBe(false)
    expect(msg.triggerEvent).toHaveBeenCalledWith('close')
  })

  it('Naive UI 动效状态机、Skyline 兼容令牌与高频可移植 Props 对齐符合预期', async () => {
    // 1) Button 自定义品牌色、文字色与 Skyline 安全显式 spinner 颜色令牌
    const { instance: customBtn, wxml: btnWxml } = await createUiInstance('n-button', {
      color: '#8a2be2',
      textColor: '#fff8dc',
      secondary: false,
      strong: true,
      iconPlacement: 'right'
    })
    expect(btnWxml).toContain('fmp-ui-button__wave')
    expect(String(customBtn.viewData.customButtonStyle)).toContain('background: #8a2be2')
    expect(String(customBtn.viewData.customButtonStyle)).toContain('--fmp-ui-btn-spinner-color: #fff8dc')

    // 2) Switch rubberBand 橡皮筋按压反馈与自定义 checkedValue / uncheckedValue
    const { instance: customSw } = await createUiInstance('n-switch', {
      value: 'webview',
      checkedValue: 'skyline',
      uncheckedValue: 'webview',
      rubberBand: true
    })
    expect(customSw.viewData.isChecked).toBe(false)
    ;(customSw.onPressStart as () => void).call(customSw)
    await flushMicrotasks()
    expect(customSw.viewData.pressing).toBe(true)
    ;(customSw.toggle as () => void).call(customSw)
    await flushMicrotasks()
    expect(customSw.viewData.pressing).toBe(false)
    expect(customSw.viewData.value).toBe('skyline')
    expect(customSw.viewData.isChecked).toBe(true)

    // 3) CheckboxGroup min / max 上下界联动禁用
    const { instance: boundedGroup } = await createUiInstance('n-checkbox-group', {
      value: ['a'],
      min: 1,
      max: 2
    })
    const { instance: boxA } = await createUiInstance('n-checkbox', { value: 'a', label: 'A' })
    const { instance: boxB } = await createUiInstance('n-checkbox', { value: 'b', label: 'B' })
    const { instance: boxC } = await createUiInstance('n-checkbox', { value: 'c', label: 'C' })
    const uA = linkRelations(boxA, [boundedGroup])
    const uB = linkRelations(boxB, [boundedGroup])
    const uC = linkRelations(boxC, [boundedGroup])
    await flushMicrotasks()
    expect(boxA.viewData.isDisabled).toBe(true)
    expect(boxB.viewData.isDisabled).toBe(false)
    ;(boxB.onTap as () => void).call(boxB)
    await flushMicrotasks()
    expect(boundedGroup.viewData.value).toEqual(['a', 'b'])
    expect(boxC.viewData.isDisabled).toBe(true)
    expect(boxA.viewData.isDisabled).toBe(false)
    uA()
    uB()
    uC()

    const { instance: customCb } = await createUiInstance('n-checkbox', {
      checked: 'off',
      checkedValue: 'on',
      uncheckedValue: 'off',
      label: '自定义勾选值'
    })
    expect(customCb.viewData.isChecked).toBe(false)
    ;(customCb.onTap as () => void).call(customCb)
    await flushMicrotasks()
    expect(customCb.viewData.checked).toBe('on')
    expect(customCb.viewData.isChecked).toBe(true)

    const { wxml: bothStepperWxml } = await createUiInstance('n-input-number', {
      value: 2,
      buttonPlacement: 'both'
    })
    expect(bothStepperWxml).toContain("buttonPlacement === 'both'")

    // 4) Rate allowHalf 半星选择与点击回弹动画相位切换
    const { instance: halfRate } = await createUiInstance('n-rate', {
      value: 0,
      count: 5,
      allowHalf: true,
      clearable: true
    })
    ;(halfRate.selectHalf as (e: unknown) => void).call(halfRate, {
      currentTarget: { dataset: { arg0: 4, fmpArgs: 'n' } }
    })
    await flushMicrotasks()
    expect(halfRate.viewData.value).toBe(3.5)
    expect(halfRate.viewData.lastTapped).toBe(4)
    expect(halfRate.viewData.popPhase).toBe(1)
    ;(halfRate.selectStar as (e: unknown) => void).call(halfRate, {
      currentTarget: { dataset: { arg0: 4, fmpArgs: 'n' } }
    })
    await flushMicrotasks()
    expect(halfRate.viewData.value).toBe(4)
    expect(halfRate.viewData.popPhase).toBe(2)

    // 5) Tabs segment / disabled 守卫 / 面板切换动效相位
    const { instance: segTabs } = await createUiInstance('n-tabs', {
      value: 'a',
      type: 'segment',
      size: 'large',
      animated: true,
      options: [
        { name: 'a', tab: 'A' },
        { name: 'b', tab: 'B', disabled: true },
        { name: 'c', tab: 'C' }
      ]
    })
    expect(segTabs.viewData.mergedType).toBe('segment')
    ;(segTabs.select as (n: string) => void).call(segTabs, 'b')
    await flushMicrotasks()
    expect(segTabs.viewData.value).toBe('a')
    ;(segTabs.select as (n: string) => void).call(segTabs, 'c')
    await flushMicrotasks()
    expect(segTabs.viewData.value).toBe('c')
    expect(segTabs.viewData.panePhase).toBe(1)

    // 6) Collapse + CollapseItem arrowPlacement='right' 透传与平滑高度过渡样式
    const { instance: rightCollapse } = await createUiInstance('n-collapse', {
      expandedNames: [],
      arrowPlacement: 'right'
    })
    const { instance: colItem } = await createUiInstance('n-collapse-item', {
      name: 'x',
      title: '折叠项'
    })
    const uCol = linkRelations(colItem, [rightCollapse])
    await flushMicrotasks()
    expect(colItem.viewData.mergedArrowPlacement).toBe('right')
    expect(colItem.viewData.bodyWrapStyle).toBe('max-height: 0px; opacity: 0;')
    ;(colItem.onHeaderTap as () => void).call(colItem)
    await flushMicrotasks()
    expect(colItem.viewData.isExpanded).toBe(true)
    expect(String(colItem.viewData.bodyWrapStyle)).toContain('opacity: 1;')
    uCol()

    // 7) Modal 状态图标、bordered 与 loading 防重复提交
    const { instance: warnModal } = await createUiInstance('n-modal', {
      show: true,
      type: 'warning',
      bordered: true,
      loading: true,
      positiveText: '提交'
    })
    expect(warnModal.viewData.statusGlyph).toBe('!')
    ;(warnModal.handlePositive as () => void).call(warnModal)
    await flushMicrotasks()
    expect(warnModal.viewData.show).toBe(true)
    updateProps(warnModal, { loading: false })
    ;(warnModal.handlePositive as () => void).call(warnModal)
    await flushMicrotasks()
    expect(warnModal.viewData.show).toBe(false)

    // 8) Message 两阶段退场动画（show 立即置 false，closing 维持退场帧后归零）
    const { instance: animMsg } = await createUiInstance('n-message', {
      show: true,
      type: 'info',
      content: '平滑退场'
    })
    expect(animMsg.viewData.isVisible).toBe(true)
    ;(animMsg.handleClose as () => void).call(animMsg)
    await flushMicrotasks()
    expect(animMsg.viewData.show).toBe(false)
    expect(animMsg.viewData.closing).toBe(true)
    expect(animMsg.viewData.isVisible).toBe(true)
    await new Promise<void>(resolveWait => setTimeout(resolveWait, 220))
    await flushMicrotasks()
    expect(animMsg.viewData.closing).toBe(false)
    expect(animMsg.viewData.isVisible).toBe(false)

    // 9) Progress processing + indicatorPlacement='inside' 自适应轨道高度 & Badge processing 缩放隐藏
    const { instance: insideProg } = await createUiInstance('n-progress', {
      percentage: 64,
      processing: true,
      indicatorPlacement: 'inside',
      height: 8
    })
    expect(insideProg.viewData.effectiveHeight).toBe(16)

    const { instance: procBadge } = await createUiInstance('n-badge', {
      value: 9,
      processing: true,
      show: true
    })
    expect(procBadge.viewData.hasPayload).toBe(true)
    expect(procBadge.viewData.visible).toBe(true)
    updateProps(procBadge, { show: false })
    await flushMicrotasks()
    expect(procBadge.viewData.hasPayload).toBe(true)
    expect(procBadge.viewData.visible).toBe(false)
  })
})
