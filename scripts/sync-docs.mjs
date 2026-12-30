import { parse } from '@vue/compiler-sfc'
import { existsSync } from 'node:fs'
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const uiRoot = fileURLToPath(new URL('../', import.meta.url))
const docsDir = join(uiRoot, 'docs')
const componentsDocsDir = join(docsDir, 'components')
const publicDir = join(docsDir, 'public')
const sidebarJsonPath = join(docsDir, '.vitepress', 'components-sidebar.json')

const categories = [
  { key: 'basic', label: '基础组件 (Basic)' },
  { key: 'layout', label: '布局组件 (Layout)' },
  { key: 'form', label: '表单与录入 (Form)' },
  { key: 'display', label: '数据展示 (Display)' },
  { key: 'feedback', label: '反馈与弹层 (Feedback)' },
  { key: 'navigation', label: '导航组件 (Navigation)' }
]

function escapeVitePressProse(md) {
  const lines = md.split(/\r?\n/)
  let inFence = false
  return lines
    .map(line => {
      if (/^\s*```/.test(line)) {
        inFence = !inFence
        return line
      }
      if (inFence) return line
      const parts = line.split(/(`[^`]*`)/g)
      return parts
        .map((part, idx) => {
          if (idx % 2 === 1) return part
          return part
            .replace(/\{\{([^}]+)\}\}/g, '`{{$1}}`')
            .replace(/<(\/?(?:n-[a-z0-9-]+|N[A-Z][A-Za-z0-9]*|view|text|slot|scroll-view|page-container|input|textarea|button|navigator|swiper|swiper-item|image|icon|label|form|picker|picker-view|slider|switch|checkbox|radio)[^>]*)>/g, '`<$1>`')
        })
        .join('')
    })
    .join('\n')
}

async function syncDocs() {
  const entries = (await readdir(join(uiRoot, 'src'), { withFileTypes: true }))
    .filter(entry => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))

  await mkdir(componentsDocsDir, { recursive: true })
  await mkdir(publicDir, { recursive: true })
  await mkdir(join(docsDir, '.vitepress'), { recursive: true })

  const existingFiles = await readdir(componentsDocsDir).catch(() => [])
  for (const file of existingFiles) {
    if (file.endsWith('.md')) {
      await rm(join(componentsDocsDir, file), { force: true })
    }
  }

  const grouped = new Map(categories.map(c => [c.key, []]))
  const allComponents = []

  for (const entry of entries) {
    const name = entry.name
    const dir = join(uiRoot, 'src', name)
    const [meta, compCode, readmeRaw, demoMdRaw] = await Promise.all([
      readFile(join(dir, 'demo.json'), 'utf8').then(JSON.parse),
      readFile(join(dir, 'Comp.vue'), 'utf8'),
      readFile(join(dir, 'README.md'), 'utf8'),
      readFile(join(dir, 'demo.md'), 'utf8')
    ])

    const inline = parse(compCode, { filename: join(dir, 'Comp.vue') }).descriptor.template?.attrs['fmp-mode'] === 'inline'
    const hasComposable = existsSync(join(dir, 'composable.ts'))

    const rewrittenReadme = escapeVitePressProse(
      readmeRaw
        .replace(/\]\(\.\/demo\.md\)/g, '](#最小示例)')
        .replace(
          /\[([^\]]+)\]\(\.\.\/\.\.\/examples\/ui-showcase\/src\/pages\/([^)]+)\)/g,
          '`examples/ui-showcase/src/pages/$2`'
        )
        .replace(/\]\(\.\.\/([a-z0-9-]+)\/README\.md\)/g, '](/components/$1)')
    )

    const badges = [
      inline ? '`inline 零实例`' : '`Native 组件`',
      hasComposable ? '`静态 Composable`' : ''
    ].filter(Boolean).join(' · ')

    const rewrittenDemoMd = escapeVitePressProse(
      demoMdRaw.replace(
        /\[([^\]]+)\]\(\.\.\/\.\.\/examples\/ui-showcase\/src\/pages\/([^)]+)\)/g,
        '`examples/ui-showcase/src/pages/$2`'
      )
    )

    const pageContent = [
      rewrittenReadme.trim(),
      '',
      `> 编译模式：${badges} · 子路径：\`fuckmp-ui/${name}\``,
      '',
      '## 最小示例',
      '',
      rewrittenDemoMd.trim(),
      ''
    ].join('\n')

    await writeFile(join(componentsDocsDir, `${name}.md`), pageContent, 'utf8')

    const info = { name, title: meta.title, category: meta.category, inline, hasComposable }
    allComponents.push(info)
    const bucket = grouped.get(meta.category)
    if (bucket) bucket.push(info)
  }

  const sidebar = [
    {
      text: '组件总览',
      items: [{ text: `全部 ${allComponents.length} 个组件`, link: '/components/' }]
    },
    ...categories.map(({ key, label }) => {
      const items = grouped.get(key) ?? []
      return {
        text: `${label} (${items.length})`,
        collapsed: key !== 'basic',
        items: items.map(item => ({
          text: item.title,
          link: `/components/${item.name}`
        }))
      }
    })
  ]

  await writeFile(sidebarJsonPath, JSON.stringify(sidebar, null, 2) + '\n', 'utf8')

  const indexLines = [
    `# 组件总览（${allComponents.length} 个）`,
    '',
    'FuckMP UI 按子路径独立导出每个组件、类型与静态 Composable，支持 WebView 与 Skyline 双引擎。',
    ''
  ]

  for (const { key, label } of categories) {
    const items = grouped.get(key) ?? []
    if (!items.length) continue
    indexLines.push(`## ${label}（${items.length}）`, '')
    indexLines.push('| 组件 | 子路径 | 模式 |')
    indexLines.push('| :--- | :--- | :--- |')
    for (const item of items) {
      const mode = item.inline ? 'Inline 零实例' : item.hasComposable ? 'Native + Composable' : 'Native'
      indexLines.push(`| [${item.title}](/components/${item.name}) | \`fuckmp-ui/${item.name}\` | ${mode} |`)
    }
    indexLines.push('')
  }

  await writeFile(join(componentsDocsDir, 'index.md'), indexLines.join('\n'), 'utf8')

  for (const file of ['llms.txt', 'llms-full.txt']) {
    const src = join(uiRoot, file)
    if (existsSync(src)) {
      await copyFile(src, join(publicDir, file))
    }
  }

  console.log(`Synced ${allComponents.length} component docs and llms.txt to VitePress.`)
}

await syncDocs()
