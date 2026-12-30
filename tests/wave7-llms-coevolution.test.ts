import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'fuckmp'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import {
  createWeChatInstance,
  dispatchWeChatEvent,
  flushWeChatWatchers,
  linkWeChatRelations,
  loadWeChatRegistration,
  runWeChatLifecycle,
  setWeChatProperties
} from './helpers/native-wechat.js'

const uiRoot = fileURLToPath(new URL('../', import.meta.url))

describe('Wave 7 Naive UI llms.txt 协同演进组件与静态 Composable 验证', () => {
  let root: string
  let output: string
  const runtimeCache = new Map<string, { exports: unknown }>()

  async function resolvePkgComponent(pageName: string, tagName: string): Promise<string> {
    const pageJson = JSON.parse(await readFile(join(output, `pages/${pageName}.json`), 'utf8')) as {
      usingComponents: Record<string, string>
    }
    const rel = pageJson.usingComponents[tagName]
    if (!rel) throw new Error(`Component ${tagName} not registered in pages/${pageName}.json`)
    return resolve(output, 'pages', rel).slice(output.length + 1)
  }

  beforeAll(async () => {
    root = await mkdtemp(join(tmpdir(), 'fmp-ui-wave7-'))
    const input = join(root, 'src')
    output = join(root, 'out')
    await mkdir(join(root, 'node_modules'), { recursive: true })
    await symlink(uiRoot, join(root, 'node_modules/fuckmp-ui'), 'junction')

    const pages: Record<string, string> = {
      'app.json': JSON.stringify({
        pages: [
          'pages/modal-test',
          'pages/tabs-test',
          'pages/drawer-test',
          'pages/form-gi-test',
          'pages/core-upgrades',
          'pages/typography-test'
        ]
      }),
      'pages/modal-test.vue': `<template>
  <view>
    <NModal v-model:show="modalShow" :preset="modalPreset" :type="modalType"
      :title="modalTitle" :content="modalContent"
      :positive-text="modalPositiveText" :negative-text="modalNegativeText" />
  </view>
</template>
<script setup lang="ts">
import NModal from 'fuckmp-ui/modal'
import { useModal } from 'fuckmp-ui/modal/composable'

const {
  modalShow, modalPreset, modalType, modalTitle, modalContent,
  modalPositiveText, modalNegativeText, create, destroyAll
} = useModal()

function openConfirm() {
  create({
    preset: 'dialog',
    type: 'warning',
    title: '确认归档',
    content: '归档后仍可只读查看',
    positiveText: '归档',
    negativeText: '取消'
  })
}

function closeAll() {
  destroyAll()
}
</script>`,
      'pages/tabs-test.vue': `<template>
  <NTabs v-model:value="active" default-value="b" closable addable>
    <NTabPane name="a" tab="面板A"><text>A</text></NTabPane>
    <NTabPane name="b" tab="面板B" display-directive="show:lazy"><text>B</text></NTabPane>
  </NTabs>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import NTabPane from 'fuckmp-ui/tab-pane'
import NTabs from 'fuckmp-ui/tabs'

const active = ref('')
</script>`,
      'pages/drawer-test.vue': `<template>
  <NDrawer v-model:show="open" placement="right" :default-width="280">
    <NDrawerContent title="筛选设置" closable>
      <text>内容区</text>
    </NDrawerContent>
  </NDrawer>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import NDrawer from 'fuckmp-ui/drawer'
import NDrawerContent from 'fuckmp-ui/drawer-content'

const open = ref(true)
</script>`,
      'pages/form-gi-test.vue': `<template>
  <NForm :model="model" :rules="rules">
    <NGrid :cols="24" :x-gap="12">
      <NFormItem label="邮箱" path="email">
        <NInput v-model:value="model.email" />
      </NFormItem>
      <NFormItemGi :span="12" :x-gap="12" label="编码" path="code">
        <NInput v-model:value="model.code" />
      </NFormItemGi>
    </NGrid>
  </NForm>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import NForm from 'fuckmp-ui/form'
import type { FormRules } from 'fuckmp-ui/form/types'
import NFormItem from 'fuckmp-ui/form-item'
import NFormItemGi from 'fuckmp-ui/form-item-gi'
import NGrid from 'fuckmp-ui/grid'
import NInput from 'fuckmp-ui/input'

const model = reactive({ email: '', code: '' })
const rules: FormRules = {
  email: { type: 'email', required: true, message: '请输入有效邮箱' },
  code: { len: 4, level: 'warning', message: '建议填写 4 位编码' }
}
</script>`,
      'pages/core-upgrades.vue': `<template>
  <NConfigProvider :theme="{ name: 'dark' }" :theme-overrides="{ common: { primaryColor: '#7c3aed', borderRadius: '10px' } }">
    <NCard title="分段卡片" segmented hoverable>
      <NProgress type="circle" status="success" :percentage="75" />
      <NInput default-value="init" type="password" show-password-on="click" loading />
      <NSelect :options="opts" multiple filterable :max-tag-count="1" :default-value="['a', 'b']" />
    </NCard>
  </NConfigProvider>
</template>
<script setup lang="ts">
import NCard from 'fuckmp-ui/card'
import NConfigProvider from 'fuckmp-ui/config-provider'
import NInput from 'fuckmp-ui/input'
import NProgress from 'fuckmp-ui/progress'
import NSelect from 'fuckmp-ui/select'

const opts = [
  { label: '选项A', value: 'a' },
  { label: '选项B', value: 'b' },
  { label: '选项C', value: 'c' }
]
</script>`,
      'pages/typography-test.vue': `<template>
  <view>
    <NH1 prefix="bar" type="primary"><text>H1</text></NH1>
    <NH2 prefix="bar"><text>H2</text></NH2>
    <NH3><text>H3</text></NH3>
    <NH4><text>H4</text></NH4>
    <NH5><text>H5</text></NH5>
    <NH6><text>H6</text></NH6>
    <NP :depth="2"><text>段落</text></NP>
    <NA href="/pages/modal-test" underline><text>链接</text></NA>
    <NHr dashed />
    <NUl><NLi><text>无序项</text></NLi></NUl>
    <NOl><NLi marker="1."><text>有序项</text></NLi></NOl>
  </view>
</template>
<script setup lang="ts">
import NA from 'fuckmp-ui/a'
import NH1 from 'fuckmp-ui/h1'
import NH2 from 'fuckmp-ui/h2'
import NH3 from 'fuckmp-ui/h3'
import NH4 from 'fuckmp-ui/h4'
import NH5 from 'fuckmp-ui/h5'
import NH6 from 'fuckmp-ui/h6'
import NHr from 'fuckmp-ui/hr'
import NLi from 'fuckmp-ui/li'
import NOl from 'fuckmp-ui/ol'
import NP from 'fuckmp-ui/p'
import NUl from 'fuckmp-ui/ul'
</script>`
    }

    for (const [rel, code] of Object.entries(pages)) {
      const target = join(input, rel)
      await mkdir(dirname(target), { recursive: true })
      await writeFile(target, code)
    }

    const res = await compile({ input, output, appId: 'test-app-id' })
    expect(res.errors).toEqual([])
    expect(res.warnings).toEqual([])
  }, 30000)

  afterAll(async () => {
    if (root) await rm(root, { recursive: true, force: true })
  })

  it('useModal() 静态组合式编译期内联展开并驱动 NModal 头尾按需挂载', async () => {
    const pageReg = await loadWeChatRegistration(output, 'pages/modal-test', 'Page', runtimeCache)
    const page = createWeChatInstance(pageReg.options)
    runWeChatLifecycle(page, 'onLoad')
    await flushWeChatWatchers()
    expect(page.data.modalShow).toBe(false)

    ;(page.openConfirm as () => void)()
    await flushWeChatWatchers()
    expect(page.data.modalShow).toBe(true)
    expect(page.data.modalType).toBe('warning')
    expect(page.data.modalTitle).toBe('确认归档')
    expect(page.data.modalPositiveText).toBe('归档')

    ;(page.closeAll as () => void)()
    await flushWeChatWatchers()
    expect(page.data.modalShow).toBe(false)

    const modalCompPath = await resolvePkgComponent('modal-test', 'n-modal')
    const modalReg = await loadWeChatRegistration(output, modalCompPath, 'Component', runtimeCache)
    const bareModal = createWeChatInstance(modalReg.options, {
      title: '',
      closable: false,
      type: 'default',
      positiveText: '',
      negativeText: '',
      fmpSlotPresence: {}
    })
    runWeChatLifecycle(bareModal, 'attached')
    await flushWeChatWatchers()
    expect(bareModal.data.hasHeader).toBe(false)
    expect(bareModal.data.hasFooter).toBe(false)
  })

  it('声明式 <NTabs><NTabPane> 注册同步与 displayDirective="show:lazy" 状态保活', async () => {
    const tabsPath = await resolvePkgComponent('tabs-test', 'n-tabs')
    const panePath = await resolvePkgComponent('tabs-test', 'n-tab-pane')
    const [tabsReg, paneReg] = await Promise.all([
      loadWeChatRegistration(output, tabsPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, panePath, 'Component', runtimeCache)
    ])

    const tabs = createWeChatInstance(tabsReg.options, { value: '', defaultValue: 'a' })
    const paneA = createWeChatInstance(paneReg.options, { name: 'a', tab: '面板A', displayDirective: 'if' })
    const paneB = createWeChatInstance(paneReg.options, { name: 'b', tab: '面板B', displayDirective: 'show:lazy' })

    runWeChatLifecycle(tabs, 'attached')
    runWeChatLifecycle(paneA, 'attached')
    runWeChatLifecycle(paneB, 'attached')
    linkWeChatRelations(paneA, [tabs])
    linkWeChatRelations(paneB, [tabs])
    runWeChatLifecycle(tabs, 'ready')
    runWeChatLifecycle(paneA, 'ready')
    runWeChatLifecycle(paneB, 'ready')
    await flushWeChatWatchers()

    expect(tabs.data.value).toBe('a')
    expect((tabs.data.mergedTabs as Array<{ name: string }>).map(t => t.name)).toEqual(['a', 'b'])
    expect(paneA.data.shouldMount).toBe(true)
    expect(paneB.data.shouldMount).toBe(false)

    // 切换到 b 后，paneB 激活并永久保持 shouldMount = true（show:lazy 保活）
    setWeChatProperties(tabs, { value: 'b' })
    await flushWeChatWatchers()
    expect(paneA.data.shouldMount).toBe(false)
    expect(paneB.data.shouldMount).toBe(true)
    expect(paneB.data.paneStyle).toBe('')

    setWeChatProperties(tabs, { value: 'a' })
    await flushWeChatWatchers()
    expect(paneB.data.shouldMount).toBe(true)
    expect(paneB.data.paneStyle).toBe('display: none;')
  })

  it('<NDrawer><NDrawerContent> 关闭按钮通过 provide/inject 联动收起父级抽屉', async () => {
    const drawerPath = await resolvePkgComponent('drawer-test', 'n-drawer')
    const contentPath = await resolvePkgComponent('drawer-test', 'n-drawer-content')
    const [drawerReg, contentReg] = await Promise.all([
      loadWeChatRegistration(output, drawerPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, contentPath, 'Component', runtimeCache)
    ])

    const drawer = createWeChatInstance(drawerReg.options, { show: true, defaultWidth: 280 })
    const content = createWeChatInstance(contentReg.options, { title: '筛选设置', closable: true, fmpSlotPresence: {} })

    runWeChatLifecycle(drawer, 'attached')
    runWeChatLifecycle(content, 'attached')
    linkWeChatRelations(content, [drawer])
    await flushWeChatWatchers()

    expect(String(drawer.data.panelStyle)).toContain('280px')
    expect(content.data.hasHeader).toBe(true)

    dispatchWeChatEvent(content, contentReg.wxml, '.fmp-ui-drawer-content__close', 'tap')
    await flushWeChatWatchers()
    expect(drawer.data.show).toBe(false)
  })

  it('NForm + NFormItem + NFormItemGi 支持 email / len / warning 级规则与自定义同步 validator', async () => {
    const formPath = await resolvePkgComponent('form-gi-test', 'n-form')
    const itemPath = await resolvePkgComponent('form-gi-test', 'n-form-item')
    const giPath = await resolvePkgComponent('form-gi-test', 'n-form-item-gi')
    const [formReg, itemReg, giReg] = await Promise.all([
      loadWeChatRegistration(output, formPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, itemPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, giPath, 'Component', runtimeCache)
    ])

    const form = createWeChatInstance(formReg.options, {
      model: { email: 'not-an-email', code: '12' },
      rules: {
        email: { type: 'email', required: true, message: '请输入有效邮箱' },
        code: { len: 4, level: 'warning', message: '建议填写 4 位编码' }
      }
    })
    const emailItem = createWeChatInstance(itemReg.options, { label: '邮箱', path: 'email' })
    const codeGi = createWeChatInstance(giReg.options, { label: '编码', path: 'code', span: 12, cols: 24 })

    runWeChatLifecycle(form, 'attached')
    runWeChatLifecycle(emailItem, 'attached')
    runWeChatLifecycle(codeGi, 'attached')
    linkWeChatRelations(emailItem, [form])
    linkWeChatRelations(codeGi, [form])
    runWeChatLifecycle(emailItem, 'ready')
    runWeChatLifecycle(codeGi, 'ready')
    await flushWeChatWatchers()

    const formExport = (formReg.options.export as () => {
      validate: () => Promise<{ valid: boolean; errors: Array<{ path: string; message: string }>; warnings?: Array<{ path: string; message: string }> }>
      restoreValidation: () => void
    }).call(form)

    const res1 = await formExport.validate()
    await flushWeChatWatchers()
    expect(res1.valid).toBe(false)
    expect(res1.errors).toEqual([{ path: 'email', message: '请输入有效邮箱' }])
    expect(res1.warnings).toEqual([{ path: 'code', message: '建议填写 4 位编码' }])
    expect(emailItem.data.mergedStatus).toBe('error')
    expect(codeGi.data.mergedStatus).toBe('warning')

    // 修正 email 后，warning 不阻塞表单 valid === true
    setWeChatProperties(form, { model: { email: 'dev@example.com', code: '12' } })
    await flushWeChatWatchers()
    const res2 = await formExport.validate()
    expect(res2.valid).toBe(true)
    expect(res2.warnings).toEqual([{ path: 'code', message: '建议填写 4 位编码' }])

    formExport.restoreValidation()
    await flushWeChatWatchers()
    expect(codeGi.data.mergedStatus).toBe('')
  })

  it('NConfigProvider themeOverrides、NProgress circle/dashboard、NInput showPasswordOn、NSelect filterable/maxTagCount 与 NCard 空槽零留白', async () => {
    const cfgPath = await resolvePkgComponent('core-upgrades', 'n-config-provider')
    const cardPath = await resolvePkgComponent('core-upgrades', 'n-card')
    const progPath = await resolvePkgComponent('core-upgrades', 'n-progress')
    const inputPath = await resolvePkgComponent('core-upgrades', 'n-input')
    const selPath = await resolvePkgComponent('core-upgrades', 'n-select')

    const [cfgReg, cardReg, progReg, inputReg, selReg] = await Promise.all([
      loadWeChatRegistration(output, cfgPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, cardPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, progPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, inputPath, 'Component', runtimeCache),
      loadWeChatRegistration(output, selPath, 'Component', runtimeCache)
    ])

    const cfg = createWeChatInstance(cfgReg.options, {
      theme: { name: 'dark' },
      themeOverrides: { common: { primaryColor: '#7c3aed', borderRadius: '10px' } }
    })
    runWeChatLifecycle(cfg, 'attached')
    await flushWeChatWatchers()
    expect(cfg.data.resolvedTheme).toBe('dark')
    expect(String(cfg.data.themeVarsStyle)).toContain('--fmp-ui-primary-color: #7c3aed')
    expect(String(cfg.data.themeVarsStyle)).toContain('--fmp-ui-radius: 10px')

    const card = createWeChatInstance(cardReg.options, {
      title: '',
      closable: false,
      segmented: true,
      hoverable: true,
      fmpSlotPresence: {}
    })
    runWeChatLifecycle(card, 'attached')
    await flushWeChatWatchers()
    expect(card.data.hasHeader).toBe(false)
    expect(cardReg.wxml).toContain('fmpSlotPresence.s_666f6f746572')

    const prog = createWeChatInstance(progReg.options, { type: 'dashboard', percentage: 50, gapDegree: 80 })
    runWeChatLifecycle(prog, 'attached')
    await flushWeChatWatchers()
    expect(String(prog.data.ringOuterStyle)).toContain('conic-gradient(from 220deg')

    const input = createWeChatInstance(inputReg.options, {
      type: 'password',
      showPasswordOn: 'click',
      defaultValue: 'secret'
    })
    runWeChatLifecycle(input, 'attached')
    await flushWeChatWatchers()
    expect(input.data.value).toBe('secret')
    expect(input.data.isPasswordMasked).toBe(true)
    dispatchWeChatEvent(input, inputReg.wxml, '.fmp-ui-input-eye', 'tap')
    await flushWeChatWatchers()
    expect(input.data.isPasswordMasked).toBe(false)

    const sel = createWeChatInstance(selReg.options, {
      options: [
        { label: 'Skyline Engine', value: 'skyline' },
        { label: 'WebView Engine', value: 'webview' },
        { label: 'WXS Runtime', value: 'wxs' }
      ],
      multiple: true,
      filterable: true,
      maxTagCount: 1,
      defaultValue: ['skyline', 'wxs']
    })
    runWeChatLifecycle(sel, 'attached')
    await flushWeChatWatchers()
    expect(sel.data.displayLabel).toBe('Skyline Engine +1')
    dispatchWeChatEvent(sel, selReg.wxml, '.fmp-ui-select-sheet__search-input', 'input', { value: 'wxs' })
    await flushWeChatWatchers()
    expect((sel.data.filteredOptions as Array<{ value: string }>).map(o => o.value)).toEqual(['wxs'])
  })

  it('12 个 Typography 排版组件全部编译期零实例内联（usingComponents 为空对象）', async () => {
    const typoJson = JSON.parse(await readFile(join(output, 'pages/typography-test.json'), 'utf8')) as {
      usingComponents?: Record<string, string>
    }
    expect(typoJson.usingComponents ?? {}).toEqual({})
    const typoWxml = await readFile(join(output, 'pages/typography-test.wxml'), 'utf8')
    expect(typoWxml).toContain('fmp-ui-h1')
    expect(typoWxml).toContain('fmp-ui-h6')
    expect(typoWxml).toContain('<navigator')
    expect(typoWxml).toContain('fmp-ui-li__marker')
  })
})
