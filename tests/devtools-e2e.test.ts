import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, statSync } from 'node:fs'
import { cp, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import automator from 'miniprogram-automator'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

type MiniProgramInstance = Awaited<ReturnType<typeof automator.launch>>
type PageInstance = NonNullable<Awaited<ReturnType<MiniProgramInstance['currentPage']>>>
type ElementInstance = NonNullable<Awaited<ReturnType<PageInstance['$']>>>

interface CustomComponentElement extends ElementInstance {
  data(path?: string): Promise<unknown>
}

interface InputControlElement extends ElementInstance {
  input(value: string): Promise<void>
}

const runDevtoolsE2E = process.env.FUCKMP_UI_DEVTOOLS_E2E === '1'
const describeDevtools = runDevtoolsE2E ? describe : describe.skip

const uiRoot = fileURLToPath(new URL('../', import.meta.url))
const showcaseDist = join(uiRoot, 'examples/ui-showcase/dist')
const defaultCliPath = '/Applications/wechatwebdevtools.app/Contents/MacOS/cli'
const cliPath = process.env.WECHAT_IDE_CLI || defaultCliPath
const wechatIdeBin = join(dirname(cliPath), 'wechatide')
const appBundleContents = resolve(dirname(cliPath), '..')
const wccBin = join(appBundleContents, 'Resources/app.asar.unpacked/node_modules/wcc-exec/wcc')
const wcscBin = join(appBundleContents, 'Resources/app.asar.unpacked/node_modules/wcc-exec/wcsc')
const devtoolsAppId = process.env.FUCKMP_UI_DEVTOOLS_APPID || 'touristappid'

const ideManagedJsonFiles = new Set(['project.config.json', 'project.private.config.json'])
const businessExtensions = new Set(['.js', '.json', '.wxml', '.wxss', '.wxs'])

const delay = (ms: number) => new Promise<void>(resolveDelay => setTimeout(resolveDelay, ms))

async function findFreePort(): Promise<number> {
  return new Promise<number>((resolvePort, rejectPort) => {
    const srv = createServer()
    srv.unref()
    srv.on('error', rejectPort)
    srv.listen(0, '127.0.0.1', () => {
      const address = srv.address()
      const port = typeof address === 'object' && address !== null ? address.port : 0
      srv.close(err => (err ? rejectPort(err) : resolvePort(port)))
    })
  })
}

async function listFilesRecursive(root: string): Promise<string[]> {
  const entries = await readdir(root, { withFileTypes: true })
  const files: string[] = []
  for (const entry of entries) {
    const fullPath = join(root, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await listFilesRecursive(fullPath)))
    } else if (entry.isFile()) {
      files.push(fullPath)
    }
  }
  return files.sort()
}

async function computeBusinessArtifactHashes(root: string): Promise<Record<string, string>> {
  const hashes: Record<string, string> = {}
  for (const filePath of await listFilesRecursive(root)) {
    const rel = relative(root, filePath).replaceAll('\\', '/')
    if (ideManagedJsonFiles.has(rel)) continue
    if (!businessExtensions.has(extname(rel))) continue
    const content = await readFile(filePath)
    hashes[rel] = createHash('sha256').update(content).digest('hex')
  }
  return hashes
}

async function queryAll(target: PageInstance | ElementInstance, selector: string): Promise<ElementInstance[]> {
  const list = (await target.$$(selector)) as unknown
  return Array.isArray(list) ? (list as ElementInstance[]) : []
}

async function waitForSimulatorReady(mp: MiniProgramInstance, timeoutMs = 30000): Promise<PageInstance> {
  const deadline = Date.now() + timeoutMs
  let lastError: unknown
  while (Date.now() < deadline) {
    try {
      const page = await mp.currentPage()
      if (page) {
        const root = await page.$('.demo-page')
        if (root) return page
      }
    } catch (err) {
      lastError = err
    }
    await delay(400)
  }
  throw new Error(`Simulator did not become ready within ${timeoutMs}ms: ${String(lastError ?? 'no page')}`)
}

async function reLaunchFast(mp: MiniProgramInstance, route: string, timeoutMs = 15000): Promise<PageInstance> {
  const normalized = route.replace(/^\//, '')
  await mp.callWxMethod('reLaunch', { url: '/' + normalized })
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    await delay(120)
    const page = await mp.currentPage()
    if (page && page.path === normalized) {
      const root = await page.$('.demo-page')
      if (root) return page
    }
  }
  throw new Error(`Timed out waiting for route /${normalized}`)
}

async function closeProjectCleanly(mp: MiniProgramInstance | undefined, projectDir: string): Promise<void> {
  if (mp) {
    await mp.disconnect().catch(() => {})
  }
  if (projectDir && existsSync(join(projectDir, 'project.config.json'))) {
    spawnSync(cliPath, ['close', '--project', projectDir], { stdio: 'ignore', timeout: 15000 })
    if (existsSync(wechatIdeBin)) {
      spawnSync(wechatIdeBin, ['-c', 'Codex', 'project_remove', '--project', projectDir], {
        stdio: 'ignore',
        timeout: 10000
      })
    }
    await delay(600)
  }
}

describeDevtools('WeChat DevTools E2E - fuckmp-ui & Vue 3.5 runtime verification', () => {
  let tempProjectDir = ''
  let preLaunchHashes: Record<string, string> = {}
  let miniProgram: MiniProgramInstance | undefined
  const runtimeExceptions: string[] = []

  async function ensureWebviewMiniProgram(): Promise<MiniProgramInstance> {
    if (miniProgram) return miniProgram
    if (!tempProjectDir) {
      tempProjectDir = await mkdtemp(join(tmpdir(), 'fmp-ui-devtools-'))
      await cp(showcaseDist, tempProjectDir, { recursive: true })
      preLaunchHashes = await computeBusinessArtifactHashes(tempProjectDir)
    }
    const port = await findFreePort()
    miniProgram = await automator.launch({
      cliPath,
      projectPath: tempProjectDir,
      port,
      trustProject: true,
      timeout: 60000,
      projectConfig: {
        appid: devtoolsAppId
      }
    })
    miniProgram.on('exception', (err: unknown) => {
      runtimeExceptions.push(typeof err === 'string' ? err : JSON.stringify(err))
    })
    await waitForSimulatorReady(miniProgram)
    return miniProgram
  }

  beforeAll(async () => {
    if (!existsSync(join(showcaseDist, 'app.json'))) {
      throw new Error('examples/ui-showcase/dist 未构建，请先运行 pnpm build:showcase')
    }
  })

  afterAll(async () => {
    await closeProjectCleanly(miniProgram, tempProjectDir)
    miniProgram = undefined
    if (tempProjectDir) {
      await rm(tempProjectDir, { recursive: true, force: true })
    }
  }, 30000)

  it('passes native wcc and wcsc static compilation with zero stderr and zero data-v-* residue', async () => {
    const allFiles = await listFilesRecursive(showcaseDist)
    const relFiles = allFiles.map(filePath => './' + relative(showcaseDist, filePath).replaceAll('\\', '/'))
    const wxmlAndWxs = relFiles.filter(file => file.endsWith('.wxml') || file.endsWith('.wxs'))
    const wxssFiles = relFiles.filter(file => file.endsWith('.wxss'))

    expect(wxmlAndWxs.length).toBeGreaterThanOrEqual(238)
    expect(wxssFiles.length).toBeGreaterThanOrEqual(236)

    for (const filePath of allFiles) {
      if (filePath.endsWith('.wxml') || filePath.endsWith('.wxss')) {
        const text = await readFile(filePath, 'utf8')
        expect(text).not.toMatch(/data-v-[a-z0-9]+/i)
      }
    }

    if (existsSync(wccBin)) {
      const wccResult = spawnSync(wccBin, ['-d', ...wxmlAndWxs], {
        cwd: showcaseDist,
        maxBuffer: 32 * 1024 * 1024
      })
      expect(wccResult.status).toBe(0)
      expect(wccResult.stderr.toString('utf8')).toBe('')
      expect(wccResult.stdout.byteLength).toBeGreaterThan(100000)
    }

    if (existsSync(wcscBin)) {
      const wcscResult = spawnSync(wcscBin, ['-db', ...wxssFiles], {
        cwd: showcaseDist,
        maxBuffer: 32 * 1024 * 1024
      })
      expect(wcscResult.status).toBe(0)
      expect(wcscResult.stderr.toString('utf8')).toBe('')
      expect(wcscResult.stdout.byteLength).toBeGreaterThan(500)
    }
  })

  it('renders all 131 showcase routes cleanly in WeChat DevTools WebView simulator with zero runtime exceptions', async () => {
    const mp = await ensureWebviewMiniProgram()

    const sysInfo = (await mp.systemInfo()) as { SDKVersion?: string }
    expect(typeof sysInfo.SDKVersion).toBe('string')
    expect(sysInfo.SDKVersion!.length).toBeGreaterThan(0)

    const appConfig = JSON.parse(await readFile(join(tempProjectDir, 'app.json'), 'utf8')) as {
      pages: string[]
    }
    expect(appConfig.pages).toHaveLength(131)

    for (const route of appConfig.pages) {
      const page = await reLaunchFast(mp, route)
      const heading = await page.$('.demo-heading')
      expect(heading, `route /${route} missing .demo-heading`).not.toBeNull()
      const titleText = await heading!.text()
      expect(titleText.trim().length).toBeGreaterThan(0)
    }

    expect(runtimeExceptions).toEqual([])
  }, 150000)

  it('verifies showcase gallery search, category filtering, enter/prev-next/back stack preservation, and Wave 4-7 flagship components', async () => {
    const mp = await ensureWebviewMiniProgram()
    const indexPage = await reLaunchFast(mp, 'pages/index/index')
    await indexPage.waitFor(200)

    expect(await indexPage.$('.showcase-hero')).not.toBeNull()
    expect(await indexPage.data('matchCount')).toBe(130)
    expect(await indexPage.data('activeCat')).toBe('all')

    // Filter to Form category (28 items)
    const catPills = await queryAll(indexPage, '.showcase-cat')
    expect(catPills.length).toBe(8)
    await catPills[3]!.tap()
    await indexPage.waitFor(180)
    expect(await indexPage.data('activeCat')).toBe('form')
    expect(await indexPage.data('matchCount')).toBe(28)
    expect((await queryAll(indexPage, '.showcase-item')).length).toBe(28)

    const webviewShotDir = process.env.FUCKMP_UI_DEVTOOLS_SCREENSHOT_DIR?.trim()
    if (webviewShotDir) {
      const { mkdir: mkdirAsync } = await import('node:fs/promises')
      await mkdirAsync(webviewShotDir, { recursive: true })
      await mp.screenshot({ path: join(webviewShotDir, 'wv-index-form.jpg') })
    }

    // Live search keyword filtering ('otp' -> 1 item)
    const searchInput = (await indexPage.$('.showcase-search__input')) as InputControlElement | null
    expect(searchInput).not.toBeNull()
    await searchInput!.input('otp')
    await indexPage.waitFor(200)
    expect(await indexPage.data('query')).toBe('otp')
    expect(await indexPage.data('matchCount')).toBe(1)
    expect((await queryAll(indexPage, '.showcase-item')).length).toBe(1)
    if (webviewShotDir) {
      await mp.screenshot({ path: join(webviewShotDir, 'wv-index-otp.jpg') })
    }

    // Enter /pages/input-otp via navigateTo (keeping indexPage alive at stack bottom)
    await mp.callWxMethod('navigateTo', { url: '/pages/input-otp' })
    await delay(400)
    const otpPage = (await mp.currentPage())!
    expect(otpPage.path).toBe('pages/input-otp')
    expect(await otpPage.$('.showcase-topbar')).not.toBeNull()
    const otpHosts = (await queryAll(otpPage, 'n-input-otp')) as CustomComponentElement[]
    expect(otpHosts.length).toBe(2)
    expect(await otpPage.data('code')).toBe('28')

    // Switch sub-page via redirectTo (simulating bottom prev/next pager without growing page stack)
    await mp.callWxMethod('redirectTo', { url: '/pages/qr-code' })
    await delay(400)
    const qrPage = (await mp.currentPage())!
    expect(qrPage.path).toBe('pages/qr-code')
    const qrHost = (await qrPage.$('n-qr-code')) as CustomComponentElement | null
    expect(qrHost).not.toBeNull()
    expect(String(await qrHost!.data('svgUri')).startsWith('data:image/svg+xml;utf8,')).toBe(true)

    // Tap unified top-bar '返回' button -> pops back to pages/index/index with preserved filter state
    const backBtn = (await qrPage.$('.showcase-nav-btn'))!
    await backBtn.tap()
    await delay(450)
    const returnedIndex = (await mp.currentPage())!
    expect(returnedIndex.path).toBe('pages/index/index')
    expect(await returnedIndex.data('activeCat')).toBe('form')
    expect(await returnedIndex.data('query')).toBe('otp')
    expect(await returnedIndex.data('matchCount')).toBe(1)

    // Clear search & reset to 'all'
    const clearBtn = await returnedIndex.$('.showcase-search__clear')
    expect(clearBtn).not.toBeNull()
    await clearBtn!.tap()
    await (await queryAll(returnedIndex, '.showcase-cat'))[0]!.tap()
    await returnedIndex.waitFor(180)
    expect(await returnedIndex.data('matchCount')).toBe(130)
    expect((await queryAll(returnedIndex, '.showcase-item')).length).toBe(130)
    if (webviewShotDir) {
      await mp.screenshot({ path: join(webviewShotDir, 'wv-index-all.jpg') })
    }

    // VirtualList (2,000 items backed by <= 16 visible DOM rows) + Dialog useDialog() static composable
    const vlistPage = await reLaunchFast(mp, 'pages/virtual-list')
    await vlistPage.waitFor(250)
    const vlistHost = (await vlistPage.$('n-virtual-list')) as CustomComponentElement | null
    expect(vlistHost).not.toBeNull()
    const visibleItems = (await vlistHost!.data('visibleItems')) as unknown[]
    expect(visibleItems.length).toBeGreaterThan(0)
    expect(visibleItems.length).toBeLessThanOrEqual(16)

    const dialogPage = await reLaunchFast(mp, 'pages/dialog')
    await dialogPage.waitFor(200)
    expect(await dialogPage.data('dialogShow')).toBe(false)
    const dialogBtns = await queryAll(dialogPage, 'n-button')
    await (await dialogBtns[0]!.$('.fmp-ui-button'))!.tap()
    await dialogPage.waitFor(200)
    expect(await dialogPage.data('dialogShow')).toBe(true)
    expect(await dialogPage.data('dialogType')).toBe('warning')
    if (webviewShotDir) {
      await mp.screenshot({ path: join(webviewShotDir, 'wv-dialog-open.jpg') })
      await reLaunchFast(mp, 'pages/color-picker')
      await delay(250)
      await mp.screenshot({ path: join(webviewShotDir, 'wv-color-picker.jpg') })
      await reLaunchFast(mp, 'pages/virtual-list')
      await delay(250)
      await mp.screenshot({ path: join(webviewShotDir, 'wv-virtual-list.jpg') })
    }

    // Wave 7: useModal() 5th static composable, NProgress circle/dashboard, NTabPane show:lazy, NFormItemGi, and zero-instance NH1
    const modalPage = await reLaunchFast(mp, 'pages/modal')
    await modalPage.waitFor(200)
    expect(await modalPage.data('modalShow')).toBe(false)
    const modalBtns = await queryAll(modalPage, 'n-button')
    await (await modalBtns[0]!.$('.fmp-ui-button'))!.tap()
    await modalPage.waitFor(200)
    expect(await modalPage.data('modalShow')).toBe(true)
    expect(await modalPage.data('modalTitle')).toBe('发布确认')

    const progressPage = await reLaunchFast(mp, 'pages/progress')
    await progressPage.waitFor(200)
    const progressHosts = (await queryAll(progressPage, 'n-progress')) as CustomComponentElement[]
    expect(progressHosts.length).toBe(7)
    expect(await progressHosts[5]!.$('.fmp-ui-progress-ring')).not.toBeNull()
    expect(await progressHosts[6]!.$('.fmp-ui-progress-ring')).not.toBeNull()

    const tabPanePage = await reLaunchFast(mp, 'pages/tab-pane')
    await tabPanePage.waitFor(250)
    const paneHosts = (await queryAll(tabPanePage, 'n-tab-pane')) as CustomComponentElement[]
    expect(paneHosts.length).toBe(3)
    expect(await paneHosts[1]!.data('shouldMount')).toBe(false)
    const tabPaneTabs = await queryAll((await tabPanePage.$('n-tabs'))!, '.fmp-ui-tabs__tab')
    await tabPaneTabs[1]!.tap()
    await tabPanePage.waitFor(200)
    expect(await tabPanePage.data('active')).toBe('stateful')
    expect(await paneHosts[1]!.data('shouldMount')).toBe(true)
    await tabPaneTabs[0]!.tap()
    await tabPanePage.waitFor(200)
    expect(await paneHosts[1]!.data('shouldMount')).toBe(true)
    expect(await paneHosts[1]!.data('shouldHide')).toBe(true)

    const formGiPage = await reLaunchFast(mp, 'pages/form-item-gi')
    await formGiPage.waitFor(250)
    const formGiBtns = await queryAll(formGiPage, 'n-button')
    await (await formGiBtns[0]!.$('.fmp-ui-button'))!.tap()
    await formGiPage.waitFor(250)
    expect(String(await formGiPage.data('summary'))).toContain('请填写联系人')
    expect(String(await formGiPage.data('summary'))).toContain('请输入合法邮箱地址')

    const h1Page = await reLaunchFast(mp, 'pages/h1')
    await h1Page.waitFor(200)
    expect(await h1Page.$('n-h1')).toBeNull()
    expect((await queryAll(h1Page, '.fmp-ui-heading--h1')).length).toBeGreaterThanOrEqual(2)

    expect(runtimeExceptions).toEqual([])
  }, 110000)

  it('verifies Button props/withDefaults, named + default slots, disabled/loading guards, and CSS custom properties', async () => {
    const mp = await ensureWebviewMiniProgram()
    const page = await reLaunchFast(mp, 'pages/button')
    await page.waitFor(200)

    expect(await page.data('clicks')).toBe(0)
    const buttons = await queryAll(page, 'n-button')
    expect(buttons.length).toBe(21)

    // Index 16: active primary round button with #icon slot and @click="onClick"
    const activeHost = buttons[16]!
    const activeInner = (await activeHost.$('.fmp-ui-button'))!
    expect(await activeInner.text()).toContain('添加')
    await activeInner.tap()
    await page.waitFor(200)
    expect(await page.data('clicks')).toBe(1)

    const resultEl = (await page.$('.demo-result'))!
    expect(await resultEl.text()).toBe('点击次数：1')

    // Index 17: disabled button -> tap must not increment clicks
    const disabledInner = (await buttons[17]!.$('.fmp-ui-button'))!
    await disabledInner.tap()
    await page.waitFor(150)
    expect(await page.data('clicks')).toBe(1)

    // Index 18: loading button -> renders .fmp-ui-button__spinner and blocks tap
    const loadingHost = buttons[18]!
    const spinner = await loadingHost.$('.fmp-ui-button__spinner')
    expect(spinner).not.toBeNull()
    const loadingInner = (await loadingHost.$('.fmp-ui-button'))!
    await loadingInner.tap()
    await page.waitFor(150)
    expect(await page.data('clicks')).toBe(1)

    // Index 20: style="--fmp-ui-primary-color: #8a3470" -> CSS variable crosses shadow boundary
    const themedInner = (await buttons[20]!.$('.fmp-ui-button'))!
    const bgColor = await themedInner.style('backgroundColor')
    expect(bgColor.replaceAll(' ', '')).toBe('rgb(138,52,112)')
  }, 45000)

  it('verifies Input defineModel v-model:value two-way sync, clearable @clear event, nextTick refocus, and textarea count', async () => {
    const mp = await ensureWebviewMiniProgram()
    const page = await reLaunchFast(mp, 'pages/input')
    await page.waitFor(200)

    expect(await page.data('search')).toBe('Vue 3')
    expect(await page.data('clearCount')).toBe(0)

    const inputs = (await queryAll(page, 'n-input')) as CustomComponentElement[]
    expect(inputs.length).toBe(10)

    const primaryInputHost = inputs[0]!
    const nativeInput = (await primaryInputHost.$('.fmp-ui-input')) as InputControlElement | null
    expect(nativeInput).not.toBeNull()

    await nativeInput!.trigger('focus')
    await page.waitFor(150)
    expect(await primaryInputHost.data('focused')).toBe(true)
    expect(await primaryInputHost.data('showClear')).toBe(true)

    await nativeInput!.input('Vue 3.5 Native')
    await page.waitFor(200)
    expect(await page.data('search')).toBe('Vue 3.5 Native')

    const results = await queryAll(page, '.demo-result')
    expect(await results[0]!.text()).toBe('当前输入：Vue 3.5 Native')

    // automator input.input triggers blur after typing; refocus to mount clear button
    await nativeInput!.trigger('focus')
    await page.waitFor(150)
    expect(await primaryInputHost.data('showClear')).toBe(true)

    const clearBtn = await primaryInputHost.$('.fmp-ui-input-clear')
    expect(clearBtn).not.toBeNull()
    await clearBtn!.tap()
    await page.waitFor(250)

    expect(await page.data('search')).toBe('')
    expect(await page.data('clearCount')).toBe(1)
    expect(await results[0]!.text()).toBe('当前输入：')
    expect(await results[1]!.text()).toBe('清除次数：1')
    expect(await primaryInputHost.data('focusRequested')).toBe(true)

    // Last n-input is textarea with :maxlength="30" show-count
    const textareaHost = inputs[9]!
    const countLabel = await textareaHost.$('.fmp-ui-input__count')
    expect(countLabel).not.toBeNull()
    expect(await countLabel!.text()).toBe('0 / 30')
  }, 45000)

  it('verifies CheckboxGroup and RadioGroup v-for + provide/inject native relations + computed sync', async () => {
    const mp = await ensureWebviewMiniProgram()
    const checkboxPage = await reLaunchFast(mp, 'pages/checkbox-group')
    await checkboxPage.waitFor(250)

    expect(await checkboxPage.data('selected')).toEqual(['vue'])
    expect(await checkboxPage.data('summary')).toBe('vue')

    const checkboxes = (await queryAll(checkboxPage, 'n-checkbox')) as CustomComponentElement[]
    expect(checkboxes).toHaveLength(2)
    expect(await checkboxes[0]!.data('isChecked')).toBe(true)
    expect(await checkboxes[1]!.data('isChecked')).toBe(false)

    // Tap second checkbox -> native relation updates parent group -> parent v-model & computed update
    const secondCheckboxInner = (await checkboxes[1]!.$('.fmp-ui-checkbox'))!
    await secondCheckboxInner.tap()
    await checkboxPage.waitFor(250)
    expect(await checkboxPage.data('selected')).toEqual(['vue', 'native'])
    expect(await checkboxPage.data('summary')).toBe('vue、native')
    expect(await checkboxes[1]!.data('isChecked')).toBe(true)

    // Programmatic parent mutation -> syncs down to child checkboxes via native relation observer
    const actionButtons = await queryAll(checkboxPage, 'button')
    expect(actionButtons.length).toBeGreaterThanOrEqual(2)
    await actionButtons[1]!.tap() // reset
    await checkboxPage.waitFor(200)
    expect(await checkboxPage.data('selected')).toEqual(['vue'])
    expect(await checkboxes[1]!.data('isChecked')).toBe(false)

    await actionButtons[0]!.tap() // selectAll
    await checkboxPage.waitFor(200)
    expect(await checkboxPage.data('selected')).toEqual(['vue', 'native'])
    expect(await checkboxes[0]!.data('isChecked')).toBe(true)
    expect(await checkboxes[1]!.data('isChecked')).toBe(true)

    // RadioGroup mutual exclusion + disabled item guard
    const radioPage = await reLaunchFast(mp, 'pages/radio-group')
    await radioPage.waitFor(250)
    expect(await radioPage.data('picked')).toBe('vue')

    const radios = (await queryAll(radioPage, 'n-radio')) as CustomComponentElement[]
    expect(radios).toHaveLength(3)
    await (await radios[1]!.$('.fmp-ui-radio'))!.tap()
    await radioPage.waitFor(200)
    expect(await radioPage.data('picked')).toBe('native')

    // Third radio is disabled ("locked")
    await (await radios[2]!.$('.fmp-ui-radio'))!.tap()
    await radioPage.waitFor(200)
    expect(await radioPage.data('picked')).toBe('native')
  }, 45000)

  it('verifies Tabs conditional slot, Tag @tap.stop + v-model:checked, Switch, Spin, Card multi-slots, and inline Space', async () => {
    const mp = await ensureWebviewMiniProgram()

    // Tabs
    const tabsPage = await reLaunchFast(mp, 'pages/tabs')
    await tabsPage.waitFor(200)
    expect(await tabsPage.data('tab')).toBe('park')
    const tabsHost = (await tabsPage.$('n-tabs'))!
    const tabItems = await queryAll(tabsHost, '.fmp-ui-tabs__tab')
    expect(tabItems).toHaveLength(2)
    expect(await (await tabsPage.$('.demo-card'))!.text()).toContain('PARKLIFE 内容')

    await tabItems[1]!.tap()
    await tabsPage.waitFor(200)
    expect(await tabsPage.data('tab')).toBe('rock')
    expect(await (await tabsPage.$('.demo-card'))!.text()).toContain('ROCKLIFE 内容')

    // Tag (@tap.stop close + checkable v-model:checked)
    const tagPage = await reLaunchFast(mp, 'pages/tag')
    await tagPage.waitFor(200)
    expect(await tagPage.data('closed')).toBe(false)
    expect(await tagPage.data('checked')).toBe(false)

    const tags = await queryAll(tagPage, 'n-tag')
    expect(tags).toHaveLength(8)
    const closeIcon = await tags[5]!.$('.fmp-ui-tag__close')
    expect(closeIcon).not.toBeNull()
    await closeIcon!.tap()
    await tagPage.waitFor(200)
    expect(await tagPage.data('closed')).toBe(true)

    const checkableTag = (await tags[7]!.$('.fmp-ui-tag'))!
    await checkableTag.tap()
    await tagPage.waitFor(200)
    expect(await tagPage.data('checked')).toBe(true)

    // Switch
    const switchPage = await reLaunchFast(mp, 'pages/switch')
    await switchPage.waitFor(200)
    expect(await switchPage.data('active')).toBe(true)
    const switches = await queryAll(switchPage, 'n-switch')
    await (await switches[0]!.$('.fmp-ui-switch'))!.tap()
    await switchPage.waitFor(200)
    expect(await switchPage.data('active')).toBe(false)
    await (await switches[1]!.$('.fmp-ui-switch'))!.tap() // disabled
    await switchPage.waitFor(150)
    expect(await switchPage.data('active')).toBe(false)

    // Spin
    const spinPage = await reLaunchFast(mp, 'pages/spin')
    await spinPage.waitFor(200)
    const spinHost = (await spinPage.$('n-spin'))!
    expect(await spinHost.$('.fmp-ui-spin__body')).not.toBeNull()
    const toggleBtn = (await (await spinPage.$('n-button'))!.$('.fmp-ui-button'))!
    await toggleBtn.tap()
    await spinPage.waitFor(200)
    expect(await spinPage.data('show')).toBe(false)
    expect(await spinHost.$('.fmp-ui-spin__body')).toBeNull()

    // Card multi-slots (#header-extra, default, #footer) + Space inline mode
    const cardPage = await reLaunchFast(mp, 'pages/card')
    await cardPage.waitFor(200)
    const firstCardText = await (await queryAll(cardPage, '.demo-card'))[0]!.text()
    expect(firstCardText).toContain('更多')
    expect(firstCardText).toContain('Card Content')
    expect(firstCardText).toContain('页脚')

    const spacePage = await reLaunchFast(mp, 'pages/space')
    await spacePage.waitFor(200)
    expect(await spacePage.$('n-space')).toBeNull()
    expect((await queryAll(spacePage, '.fmp-ui-space')).length).toBeGreaterThanOrEqual(2)
  }, 60000)

  it('verifies 2-level inline WXS formatting, ownerInstance.callMethod tap, and change:prop observer', async () => {
    const mp = await ensureWebviewMiniProgram()
    const wxsPage = await reLaunchFast(mp, 'pages/wxs/index')
    await wxsPage.waitFor(250)

    expect(await wxsPage.data('cents')).toBe(1234)
    const cardText = await (await wxsPage.$('.demo-card'))!.text()
    expect(cardText).toContain('页面：¥12.34')
    expect(cardText).toContain('¥12.34')

    const detailEl = await wxsPage.$('.wxs-detail')
    expect(detailEl).not.toBeNull()
    await detailEl!.tap()
    await wxsPage.waitFor(250)
    expect(await wxsPage.data('tapStatus')).toBe('WXS 已通知页面')

    const addButton = await wxsPage.$('button')
    expect(addButton).not.toBeNull()
    await addButton!.tap()
    await wxsPage.waitFor(300)
    expect(await wxsPage.data('cents')).toBe(1334)
    expect(await wxsPage.data('changeStatus')).toBe('¥12.34 → ¥13.34')

    const postHashes = await computeBusinessArtifactHashes(tempProjectDir)
    expect(postHashes).toEqual(preLaunchHashes)
    expect(runtimeExceptions).toEqual([])
  }, 45000)

  it('verifies Wave 2 Form 3-level relations + useTemplateRef validate(), Select action sheet, Result, and List/ListItem', async () => {
    const mp = await ensureWebviewMiniProgram()

    const formPage = await reLaunchFast(mp, 'pages/form')
    await formPage.waitFor(250)
    expect(await formPage.data('validationSummary')).toBe('待校验')

    const formButtons = await queryAll(formPage, 'n-button')
    expect(formButtons.length).toBeGreaterThanOrEqual(3)
    await (await formButtons[0]!.$('.fmp-ui-button'))!.tap()
    await formPage.waitFor(250)
    expect(String(await formPage.data('validationSummary'))).toContain('未通过：请输入至少 2 个字符的应用名称')

    const formInputHost = (await formPage.$('n-input')) as CustomComponentElement | null
    expect(formInputHost).not.toBeNull()
    expect(await formInputHost!.data('mergedStatus')).toBe('error')

    await (await formButtons[2]!.$('.fmp-ui-button'))!.tap()
    await formPage.waitFor(200)
    expect(await formPage.data('formDisabled')).toBe(true)
    expect(await formInputHost!.data('isDisabled')).toBe(true)

    await (await formButtons[2]!.$('.fmp-ui-button'))!.tap()
    await (await formButtons[1]!.$('.fmp-ui-button'))!.tap()
    await formPage.waitFor(200)
    expect(await formInputHost!.data('mergedStatus')).toBe('')

    const selectPage = await reLaunchFast(mp, 'pages/select')
    await selectPage.waitFor(200)
    expect(await selectPage.data('engine')).toBe('skyline')
    const selectHosts = (await queryAll(selectPage, 'n-select')) as CustomComponentElement[]
    expect(selectHosts).toHaveLength(3)
    const clearBtn = await selectHosts[0]!.$('.fmp-ui-select__clear')
    expect(clearBtn).not.toBeNull()
    await clearBtn!.tap()
    await selectPage.waitFor(200)
    expect((await selectPage.data('engine')) ?? null).toBeNull()
    expect(await (await selectPage.$('.demo-result'))!.text()).toContain('引擎：未选')

    const listPage = await reLaunchFast(mp, 'pages/list')
    await listPage.waitFor(200)
    const listItems = await queryAll(listPage, 'n-list-item')
    expect(listItems).toHaveLength(3)
    await (await listItems[1]!.$('.fmp-ui-list-item'))!.tap()
    await listPage.waitFor(200)
    expect(await listPage.data('lastClicked')).toBe('Skyline')
    await (await listItems[2]!.$('.fmp-ui-list-item'))!.tap()
    await listPage.waitFor(150)
    expect(await listPage.data('lastClicked')).toBe('Skyline')

    const resultPage = await reLaunchFast(mp, 'pages/result')
    await resultPage.waitFor(200)
    const resultBtns = await queryAll(resultPage, 'n-button')
    await (await resultBtns[2]!.$('.fmp-ui-button'))!.tap()
    await resultPage.waitFor(200)
    expect(await resultPage.data('currentStatus')).toBe('404')

    expect(runtimeExceptions).toEqual([])
  }, 60000)

  it('verifies Wave 3 external static composable useMessage(), Steps relations, Pagination, and Cascader WXS join', async () => {
    const mp = await ensureWebviewMiniProgram()

    // 1) Message + cross-package static composable useMessage()
    const msgPage = await reLaunchFast(mp, 'pages/message')
    await msgPage.waitFor(200)
    expect(await msgPage.data('messageShow')).toBe(false)
    const msgButtons = await queryAll(msgPage, 'n-button')
    expect(msgButtons).toHaveLength(4)
    await (await msgButtons[0]!.$('.fmp-ui-button'))!.tap()
    await msgPage.waitFor(200)
    expect(await msgPage.data('messageShow')).toBe(true)
    expect(await msgPage.data('messageType')).toBe('success')
    const msgHost = (await msgPage.$('n-message'))!
    expect(await (await msgHost.$('.fmp-ui-message__content'))!.text()).toContain('编译产物已通过双引擎校验')

    await (await msgButtons[2]!.$('.fmp-ui-button'))!.tap()
    await msgPage.waitFor(200)
    expect(await msgPage.data('messageType')).toBe('loading')
    expect(await msgHost.$('.fmp-ui-message__spinner')).not.toBeNull()

    await (await msgButtons[3]!.$('.fmp-ui-button'))!.tap()
    await msgPage.waitFor(200)
    expect(await msgPage.data('messageShow')).toBe(false)

    // 2) Steps + Step native relations + clickable jump + status switch
    const stepsPage = await reLaunchFast(mp, 'pages/steps')
    await stepsPage.waitFor(250)
    expect(await stepsPage.data('activeStep')).toBe(2)
    const stepHosts = (await queryAll(stepsPage, 'n-step')) as CustomComponentElement[]
    expect(stepHosts).toHaveLength(6)
    expect(await stepHosts[0]!.data('resolvedStatus')).toBe('finish')
    expect(await stepHosts[1]!.data('resolvedStatus')).toBe('process')
    expect(await stepHosts[2]!.data('resolvedStatus')).toBe('wait')
    await (await stepHosts[2]!.$('.fmp-ui-step'))!.tap()
    await stepsPage.waitFor(200)
    expect(await stepsPage.data('activeStep')).toBe(3)
    expect(await stepHosts[1]!.data('resolvedStatus')).toBe('finish')
    const stepButtons = await queryAll(stepsPage, 'n-button')
    await (await stepButtons[1]!.$('.fmp-ui-button'))!.tap()
    await stepsPage.waitFor(200)
    expect(await stepsPage.data('stepStatus')).toBe('error')
    expect(await stepHosts[2]!.data('resolvedStatus')).toBe('error')

    // 3) Pagination windowed slots + simple pagination sync
    const pagePage = await reLaunchFast(mp, 'pages/pagination')
    await pagePage.waitFor(200)
    expect(await pagePage.data('current')).toBe(4)
    const pagers = await queryAll(pagePage, 'n-pagination')
    expect(pagers).toHaveLength(2)
    const navBtns = await queryAll(pagers[0]!, '.fmp-ui-pagination__btn')
    await navBtns[1]!.tap()
    await pagePage.waitFor(200)
    expect(await pagePage.data('current')).toBe(5)
    expect(await (await pagePage.$('.demo-result'))!.text()).toContain('第 5 / 12 页')

    // 4) Cascader WXS join template lowering + clear
    const cascaderPage = await reLaunchFast(mp, 'pages/cascader')
    await cascaderPage.waitFor(200)
    const cascaders = await queryAll(cascaderPage, 'n-cascader')
    expect(cascaders).toHaveLength(3)
    expect(await (await cascaders[0]!.$('.fmp-ui-cascader__label'))!.text()).toBe('华东地域 / 上海集群 / 上海可用区 A')
    expect(await (await cascaders[1]!.$('.fmp-ui-cascader__label'))!.text()).toBe('广州可用区 B')
    await (await cascaders[0]!.$('.fmp-ui-cascader__clear'))!.tap()
    await cascaderPage.waitFor(200)
    expect((await cascaderPage.data('region')) ?? null).toBeNull()
    expect(await (await cascaderPage.$('.demo-result'))!.text()).toContain('当前可用区：未选')

    expect(runtimeExceptions).toEqual([])
  }, 60000)

  it('renders and executes interactive components cleanly under Skyline / glass-easel engine via official wechatide skill CLI', async () => {
    await closeProjectCleanly(miniProgram, tempProjectDir)
    miniProgram = undefined

    if (!existsSync(wechatIdeBin)) {
      return
    }

    const clientName = process.env.WECHAT_IDE_CLIENT || 'Codex'
    const runWechatIde = (args: string[]) => {
      const res = spawnSync(wechatIdeBin, ['-c', clientName, ...args], {
        encoding: 'utf8',
        timeout: 30000
      })
      const parsed = JSON.parse(res.stdout.trim() || '{}') as {
        ok?: boolean
        message?: string
        result?: unknown
      }
      if (!parsed.ok) {
        throw new Error(`wechatide ${args[0]} failed: ${parsed.message ?? res.stderr ?? res.stdout}`)
      }
      return parsed.result
    }

    const skylineDir = await mkdtemp(join(tmpdir(), 'fmp-ui-skyline-'))
    try {
      await cp(showcaseDist, skylineDir, { recursive: true })
      const pkgPath = join(skylineDir, 'project.config.json')
      const pkgJson = JSON.parse(await readFile(pkgPath, 'utf8')) as {
        appid: string
        setting: Record<string, unknown>
      }
      pkgJson.appid = devtoolsAppId
      pkgJson.setting = {
        ...pkgJson.setting,
        skylineRenderEnable: true
      }
      await writeFile(pkgPath, JSON.stringify(pkgJson, null, 2), 'utf8')

      const appJsonPath = join(skylineDir, 'app.json')
      const appJson = JSON.parse(await readFile(appJsonPath, 'utf8')) as Record<string, unknown>
      const windowConfig = (appJson.window as Record<string, unknown> | undefined) ?? {}
      appJson.window = {
        ...windowConfig,
        navigationStyle: 'custom'
      }
      appJson.renderer = 'skyline'
      appJson.rendererOptions = {
        skyline: {
          defaultDisplayBlock: true,
          defaultContentBox: true,
          disableABTest: true,
          sdkVersionBegin: '3.0.0',
          sdkVersionEnd: '15.255.255'
        }
      }
      appJson.componentFramework = 'glass-easel'
      appJson.lazyCodeLoading = 'requiredComponents'
      await writeFile(appJsonPath, JSON.stringify(appJson, null, 2), 'utf8')

      const appWxssPath = join(skylineDir, 'app.wxss')
      const existingWxss = await readFile(appWxssPath, 'utf8')
      await writeFile(appWxssPath, `${existingWxss}\n.demo-page { padding-top: 96px; }\n`, 'utf8')

      runWechatIde(['open_project_window', '--project', skylineDir])
      await delay(4000)

      const initialInfo = runWechatIde([
        'automation_runtime_info',
        '--project',
        skylineDir,
        '--action',
        'currentPage'
      ]) as { currentPage?: { path?: string } }
      expect(initialInfo.currentPage?.path).toBe('pages/index/index')
      const indexMatch = runWechatIde([
        'automation_page_action',
        '--project',
        skylineDir,
        '--action',
        'getData',
        '--data-path',
        'matchCount'
      ]) as { data?: number }
      expect(indexMatch.data).toBe(130)

      const screenshotDir = process.env.FUCKMP_UI_DEVTOOLS_SCREENSHOT_DIR?.trim()
      if (screenshotDir) {
        const { mkdir: mkdirAsync } = await import('node:fs/promises')
        await mkdirAsync(screenshotDir, { recursive: true })
      }

      for (const route of [
        'pages/index/index',
        'pages/button',
        'pages/nav-bar',
        'pages/date-picker',
        'pages/time-picker',
        'pages/cascader',
        'pages/upload',
        'pages/steps',
        'pages/pagination',
        'pages/action-sheet',
        'pages/message',
        'pages/form',
        'pages/form-item',
        'pages/select',
        'pages/slider',
        'pages/drawer',
        'pages/result',
        'pages/list',
        'pages/rate',
        'pages/input-number',
        'pages/collapse',
        'pages/modal',
        'pages/skeleton',
        'pages/input',
        'pages/checkbox-group',
        'pages/tabs',
        'pages/card',
        'pages/spin',
        'pages/qr-code',
        'pages/input-otp',
        'pages/virtual-list',
        'pages/gradient-text',
        'pages/color-picker',
        'pages/dialog',
        'pages/progress',
        'pages/tab-pane',
        'pages/drawer-content',
        'pages/form-item-gi',
        'pages/h1',
        'pages/wxs/index'
      ]) {
        const willShot = Boolean(
          screenshotDir &&
          [
            'pages/index/index',
            'pages/button',
            'pages/qr-code',
            'pages/input-otp',
            'pages/gradient-text',
            'pages/date-picker',
            'pages/steps',
            'pages/pagination'
          ].includes(route)
        )
        if (route !== 'pages/index/index') {
          runWechatIde(['simulator_open_page', '--project', skylineDir, '--page', route])
          await delay(willShot ? 2000 : 850)
        } else {
          await delay(1500)
        }
        const info = runWechatIde([
          'automation_runtime_info',
          '--project',
          skylineDir,
          '--action',
          'currentPage'
        ]) as { currentPage?: { path?: string } }
        expect(info.currentPage?.path).toBe(route)
        if (willShot && screenshotDir) {
          const shotName = route.replace(/^pages\//, '').replaceAll('/', '-') + '.jpg'
          const shotPath = join(screenshotDir, shotName)
          runWechatIde([
            'simulator_screenshot',
            '--project',
            skylineDir,
            '--path',
            shotPath
          ])
          expect(statSync(shotPath).size).toBeGreaterThan(20000)
        }
      }

      // Interactive Vue 3 reactive state + method execution under Skyline / glass-easel
      runWechatIde(['simulator_open_page', '--project', skylineDir, '--page', 'pages/button'])
      await delay(1200)
      const beforeClicks = runWechatIde([
        'automation_page_action',
        '--project',
        skylineDir,
        '--action',
        'getData',
        '--data-path',
        'clicks'
      ]) as { data?: number }
      expect(beforeClicks.data).toBe(0)

      runWechatIde([
        'automation_page_action',
        '--project',
        skylineDir,
        '--action',
        'callMethod',
        '--method',
        'onClick'
      ])
      await delay(300)
      const afterClicks = runWechatIde([
        'automation_page_action',
        '--project',
        skylineDir,
        '--action',
        'getData',
        '--data-path',
        'clicks'
      ]) as { data?: number }
      expect(afterClicks.data).toBe(1)

      const consoleErrors = runWechatIde([
        'get_simulator_console',
        '--project',
        skylineDir,
        '--command',
        'grep -i error'
      ])
      expect(consoleErrors).toBe('')
    } finally {
      spawnSync(wechatIdeBin, ['-c', clientName, 'close_project_window', '--project', skylineDir], {
        stdio: 'ignore',
        timeout: 15000
      })
      spawnSync(wechatIdeBin, ['-c', clientName, 'project_remove', '--project', skylineDir], {
        stdio: 'ignore',
        timeout: 10000
      })
      await rm(skylineDir, { recursive: true, force: true })
    }
  }, 300000)
})
