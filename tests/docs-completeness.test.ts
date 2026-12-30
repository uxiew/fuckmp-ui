import { parse as parseSfc } from '@vue/compiler-sfc'
import { existsSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

const uiRoot = fileURLToPath(new URL('../', import.meta.url))

function toKebabCase(input: string): string {
  return input.replace(/[A-Z]/g, ch => '-' + ch.toLowerCase())
}

function extractDeclaredProps(typesCode: string, filename: string): string[] {
  const ast = ts.createSourceFile(filename, typesCode, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  const props: string[] = []
  for (const stmt of ast.statements) {
    if (ts.isInterfaceDeclaration(stmt) && stmt.name.text.endsWith('Props')) {
      for (const member of stmt.members) {
        if (ts.isPropertySignature(member) && member.name) {
          props.push(member.name.getText(ast))
        }
      }
    }
  }
  return props
}

function extractDefinedModels(scriptCode: string, filename: string): string[] {
  const ast = ts.createSourceFile(filename, scriptCode, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  const models: string[] = []
  function visit(node: ts.Node) {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'defineModel') {
      const firstArg = node.arguments[0]
      if (firstArg && ts.isStringLiteralLike(firstArg)) {
        models.push(firstArg.text)
      } else {
        models.push('modelValue')
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  return models
}

function extractDefinedEmits(scriptCode: string, filename: string): string[] {
  const ast = ts.createSourceFile(filename, scriptCode, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  const events: string[] = []
  function visit(node: ts.Node) {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'defineEmits') {
      const typeArg = node.typeArguments?.[0]
      if (typeArg && ts.isTypeLiteralNode(typeArg)) {
        for (const member of typeArg.members) {
          if (ts.isPropertySignature(member) && member.name) {
            events.push(member.name.getText(ast).replace(/^['"]|['"]$/g, ''))
          }
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  return events
}

function extractTemplateSlots(templateCode: string): string[] {
  const slots = new Set<string>()
  for (const match of templateCode.matchAll(/<slot\b([^>]*)>/g)) {
    const attrText = match[1] ?? ''
    const nameMatch = attrText.match(/\bname="([^"]+)"/)
    slots.add(nameMatch?.[1] ?? 'default')
  }
  return [...slots]
}

describe('fuckmp-ui 文档完整性与 API 一致性门禁', () => {
  it('顶层文档索引、动效规范与 package.json 发布文件清单保持同步', async () => {
    const pkg = JSON.parse(await readFile(join(uiRoot, 'package.json'), 'utf8')) as {
      files: string[]
    }
    expect(pkg.files).toContain('src/**/README.md')
    expect(pkg.files).toContain('src/**/demo.md')
    expect(pkg.files).toContain('skills')
    expect(pkg.files).toContain('docs/authoring.md')
    expect(pkg.files).toContain('docs/components.md')
    expect(pkg.files).toContain('docs/naive-ui-parity-and-motion.md')
    expect(pkg.files).toContain('docs/roadmap.md')
    expect(pkg.files).toContain('llms.txt')
    expect(pkg.files).toContain('llms-full.txt')

    const [rootReadme, componentsDoc, motionDoc] = await Promise.all([
      readFile(join(uiRoot, 'README.md'), 'utf8'),
      readFile(join(uiRoot, 'docs/components.md'), 'utf8'),
      readFile(join(uiRoot, 'docs/naive-ui-parity-and-motion.md'), 'utf8')
    ])

    expect(rootReadme).toContain('docs/components.md')
    expect(rootReadme).toContain('docs/naive-ui-parity-and-motion.md')
    expect(motionDoc).toContain('--fmp-ui-bezier')
    expect(motionDoc).toContain('Skyline')
    expect(motionDoc).toContain('currentColor')

    const componentDirs = (await readdir(join(uiRoot, 'src'), { withFileTypes: true }))
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort()

    for (const name of componentDirs) {
      expect(componentsDoc, `docs/components.md 缺少组件 fuckmp-ui/${name}`).toContain(`fuckmp-ui/${name}`)
      expect(componentsDoc, `docs/components.md 缺少 ../src/${name}/README.md 链接`).toContain(
        `../src/${name}/README.md`
      )
    }
  })

  it('全部组件的 README.md 满足结构化章节标准且 100% 覆盖真实 Props、v-model、事件与插槽（零过期矛盾声明）', async () => {
    const componentDirs = (await readdir(join(uiRoot, 'src'), { withFileTypes: true }))
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort()

    expect(componentDirs.length).toBeGreaterThanOrEqual(129)

    const requiredSections = [
      '## 导入',
      '## 说明与视觉动效',
      '## Props 与 v-model',
      '## 事件与插槽',
      '## 小程序适配与未支持 Web 属性'
    ]

    for (const name of componentDirs) {
      const dir = join(uiRoot, 'src', name)
      const readmePath = join(dir, 'README.md')
      const demoMdPath = join(dir, 'demo.md')
      expect(existsSync(readmePath), `${name}/README.md 缺失`).toBe(true)
      expect(existsSync(demoMdPath), `${name}/demo.md 缺失`).toBe(true)

      const [readme, demoMd, typesCode, compCode] = await Promise.all([
        readFile(readmePath, 'utf8'),
        readFile(demoMdPath, 'utf8'),
        readFile(join(dir, 'types.ts'), 'utf8'),
        readFile(join(dir, 'Comp.vue'), 'utf8')
      ])

      expect(demoMd.trim().length, `${name}/demo.md 不能为空`).toBeGreaterThan(20)
      expect(readme.startsWith('# N'), `${name}/README.md 标题必须以 # N 开头`).toBe(true)

      for (const heading of requiredSections) {
        expect(readme, `${name}/README.md 缺少章节 "${heading}"`).toContain(heading)
      }

      expect(readme, `${name}/README.md 缺少组件导入路径`).toContain(`fuckmp-ui/${name}`)
      expect(readme, `${name}/README.md 缺少类型导入路径`).toContain(`fuckmp-ui/${name}/types`)
      if (existsSync(join(dir, 'composable.ts'))) {
        expect(readme, `${name}/README.md 缺少 composable 导入路径`).toContain(`fuckmp-ui/${name}/composable`)
      }

      expect(readme, `${name}/README.md 缺少 ./demo.md 链接`).toContain('](./demo.md)')
      expect(readme, `${name}/README.md 缺少 showcase 页面链接`).toContain(
        `](../../examples/ui-showcase/src/pages/${name}.vue)`
      )

      const propsStart = readme.indexOf('## Props 与 v-model')
      const eventsStart = readme.indexOf('## 事件与插槽')
      const adaptStart = readme.indexOf('## 小程序适配与未支持 Web 属性')
      const propsSection = readme.slice(propsStart, eventsStart)
      const eventsSection = readme.slice(eventsStart, adaptStart)
      const adaptSection = readme.slice(adaptStart)

      expect(adaptSection, `${name}/README.md 必须明确说明未支持的 Naive UI props`).toContain(
        '未支持的 Naive UI props'
      )

      const { descriptor } = parseSfc(compCode, { filename: join(dir, 'Comp.vue') })
      const scriptContent = descriptor.scriptSetup?.content ?? descriptor.script?.content ?? ''
      const templateContent = descriptor.template?.content ?? ''

      const declaredProps = extractDeclaredProps(typesCode, join(dir, 'types.ts'))
      const definedModels = extractDefinedModels(scriptContent, join(dir, 'Comp.vue'))
      const definedEmits = extractDefinedEmits(scriptContent, join(dir, 'Comp.vue'))
      const templateSlots = extractTemplateSlots(templateContent)

      for (const modelName of definedModels) {
        const kebabModel = toKebabCase(modelName)
        const hasCamel = propsSection.includes(`v-model:${modelName}`)
        const hasKebab = propsSection.includes(`v-model:${kebabModel}`)
        const hasDefault = modelName === 'modelValue' && propsSection.includes('v-model')
        expect(
          hasCamel || hasKebab || hasDefault,
          `${name}/README.md 的 "Props 与 v-model" 章节未列出模型 v-model:${kebabModel}`
        ).toBe(true)
      }

      const rawUnsupportedLine =
        adaptSection
          .split('\n')
          .find(line => line.includes('未支持的 Naive UI props')) ?? ''
      const unsupportedLine = rawUnsupportedLine
        .replace(/（[^）]*）/g, '')
        .replace(/\([^)]*\)/g, '')

      for (const propName of declaredProps) {
        const kebabProp = toKebabCase(propName)
        const mentionedInProps =
          propsSection.includes(`\`${propName}`) || propsSection.includes(`\`${kebabProp}`)
        expect(
          mentionedInProps,
          `${name}/README.md 的 "Props 与 v-model" 章节遗漏了 types.ts 已声明属性 "${propName}"`
        ).toBe(true)

        const falselyListedUnsupported =
          unsupportedLine.includes(`\`${propName}\``) || unsupportedLine.includes(`\`${kebabProp}\``)
        expect(
          falselyListedUnsupported,
          `${name}/README.md 将已支持属性 "${propName}" (${kebabProp}) 错误列在 "未支持的 Naive UI props" 中`
        ).toBe(false)
      }

      for (const eventName of definedEmits) {
        const kebabEvent = toKebabCase(eventName)
        const mentionedInEvents =
          eventsSection.includes(`\`${eventName}`) ||
          eventsSection.includes(`\`@${eventName}`) ||
          eventsSection.includes(`\`${kebabEvent}`) ||
          eventsSection.includes(`\`@${kebabEvent}`)
        expect(
          mentionedInEvents,
          `${name}/README.md 的 "事件与插槽" 章节遗漏了事件 "${eventName}"`
        ).toBe(true)
      }

      for (const slotName of templateSlots) {
        if (slotName === 'default') {
          expect(
            eventsSection.includes('默认') || eventsSection.includes('`default`'),
            `${name}/README.md 的 "事件与插槽" 章节遗漏了默认插槽说明`
          ).toBe(true)
        } else {
          expect(
            eventsSection.includes(`\`${slotName}\``) || eventsSection.includes(`\`#${slotName}\``),
            `${name}/README.md 的 "事件与插槽" 章节遗漏了具名插槽 "#${slotName}"`
          ).toBe(true)
        }
      }
    }
  })

  it('内置 Agent Skills (skills/fuckmp-ui) 符合 agentskills.io 6 字段开放规范且 100% 覆盖全部组件目录', async () => {
    const skillDir = join(uiRoot, 'skills/fuckmp-ui')
    const skillPath = join(skillDir, 'SKILL.md')
    expect(existsSync(skillPath)).toBe(true)

    const skillRaw = await readFile(skillPath, 'utf8')
    const lines = skillRaw.split(/\r?\n/)
    expect(lines.length).toBeLessThanOrEqual(400)
    expect(lines[0]).toBe('---')
    const fmEnd = lines.indexOf('---', 1)
    expect(fmEnd).toBeGreaterThan(1)

    const allowedKeys = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'])
    const frontmatterKeys: string[] = []
    let descriptionText = ''
    for (const rawLine of lines.slice(1, fmEnd)) {
      if (!rawLine.trim() || /^\s{2,}/.test(rawLine)) continue
      const colonIdx = rawLine.indexOf(':')
      expect(colonIdx).toBeGreaterThan(0)
      const key = rawLine.slice(0, colonIdx).trim()
      frontmatterKeys.push(key)
      expect(allowedKeys.has(key), `unexpected frontmatter key: ${key}`).toBe(true)
      if (key === 'name') {
        expect(rawLine.slice(colonIdx + 1).trim()).toBe('fuckmp-ui')
      }
      if (key === 'description') {
        descriptionText = rawLine.slice(colonIdx + 1).trim()
      }
    }
    expect(frontmatterKeys).toContain('name')
    expect(frontmatterKeys).toContain('description')
    expect(descriptionText.length).toBeGreaterThan(40)
    expect(descriptionText.length).toBeLessThanOrEqual(600)
    expect(descriptionText).not.toMatch(/[<>]/)
    expect(descriptionText).not.toMatch(/\b(?:Codex|Claude Code|request_user_input|AskUserQuestion)\b/)
    expect(skillRaw).not.toMatch(/\/Users\//)

    const openaiYaml = await readFile(join(skillDir, 'agents/openai.yaml'), 'utf8')
    expect(openaiYaml).toContain('display_name:')
    expect(openaiYaml).toContain('short_description:')
    expect(openaiYaml).toContain('$fuckmp-ui')

    const refsDir = join(skillDir, 'references')
    const refFiles = (await readdir(refsDir)).filter(f => f.endsWith('.md'))
    expect(refFiles.length).toBeGreaterThanOrEqual(3)
    for (const refFile of refFiles) {
      expect(skillRaw, `SKILL.md 未路由 references/${refFile}`).toContain(`references/${refFile}`)
      const refContent = await readFile(join(refsDir, refFile), 'utf8')
      expect(refContent).not.toMatch(/\/Users\//)
      if (refContent.split(/\r?\n/).length > 100) {
        expect(refContent).toMatch(/^##\s+(?:目录|Contents|Table of Contents)\s*$/im)
      }
    }

    const catalogContent = await readFile(join(refsDir, 'component-catalog.md'), 'utf8')
    const componentDirs = (await readdir(join(uiRoot, 'src'), { withFileTypes: true }))
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort()
    expect(componentDirs.length).toBeGreaterThanOrEqual(129)

    for (const name of componentDirs) {
      expect(
        catalogContent,
        `skills/fuckmp-ui/references/component-catalog.md 遗漏了组件 fuckmp-ui/${name}`
      ).toContain(`fuckmp-ui/${name}`)
    }
  })

  it('生成的 llms.txt 与 llms-full.txt 100% 覆盖全部组件子路径与 5 个静态 Composable 且零宿主机路径泄漏', async () => {
    const [llmsTxt, llmsFullTxt] = await Promise.all([
      readFile(join(uiRoot, 'llms.txt'), 'utf8'),
      readFile(join(uiRoot, 'llms-full.txt'), 'utf8')
    ])

    expect(llmsTxt).not.toMatch(/\/Users\//)
    expect(llmsFullTxt).not.toMatch(/\/Users\//)
    expect(llmsTxt).toContain('./llms-full.txt')

    for (const hook of ['useMessage', 'useDialog', 'useNotification', 'useLoadingBar', 'useModal']) {
      expect(llmsTxt).toContain(hook)
    }

    const componentDirs = (await readdir(join(uiRoot, 'src'), { withFileTypes: true }))
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort()

    expect(componentDirs.length).toBeGreaterThanOrEqual(129)
    for (const name of componentDirs) {
      expect(llmsTxt, `llms.txt 缺少 fuckmp-ui/${name}`).toContain(`fuckmp-ui/${name}`)
      expect(llmsTxt, `llms.txt 缺少 ./src/${name}/README.md`).toContain(`./src/${name}/README.md`)
      expect(llmsFullTxt, `llms-full.txt 缺少 fuckmp-ui/${name}`).toContain(`fuckmp-ui/${name}`)
    }
  })
})
