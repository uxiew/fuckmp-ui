import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import type { DefaultTheme } from 'vitepress'

const BASE = '/fuckmp-ui/'

function loadComponentSidebar(): DefaultTheme.SidebarItem[] {
  const sidebarPath = fileURLToPath(new URL('./components-sidebar.json', import.meta.url))
  return JSON.parse(readFileSync(sidebarPath, 'utf8')) as DefaultTheme.SidebarItem[]
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'FuckMP UI',
  description: '对标 Naive UI 视觉与动效的 129 组件微信小程序原生组件库（WebView + Skyline 双引擎）',
  base: BASE,
  lastUpdated: true,
  srcExclude: ['components.md'],
  ignoreDeadLinks: [/^\/llms(-full)?\.txt$/, /^\.\.\/src\//, /AGENTS/, /\/components$/],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#18a058' }]
  ],

  markdown: {
    config(md) {
      const defaultCodeInline = md.renderer.rules.code_inline
      if (defaultCodeInline) {
        md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
          tokens[idx].attrSet('v-pre', '')
          return defaultCodeInline(tokens, idx, options, env, self)
        }
      }
    }
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'FuckMP UI',

    search: {
      provider: 'local'
    },

    nav: [
      { text: '组件', link: '/components/' },
      { text: '编写规范', link: '/authoring' },
      { text: '视觉与动效', link: '/naive-ui-parity-and-motion' },
      { text: 'FuckMP 编译器', link: 'https://uxiew.github.io/fuckmp/' },
      { text: 'llms.txt', link: 'https://uxiew.github.io/fuckmp-ui/llms.txt', target: '_blank' }
    ],

    sidebar: {
      '/components/': loadComponentSidebar(),
      '/': [
        {
          text: '开发指南',
          items: [
            { text: '组件编写约束', link: '/authoring' },
            { text: 'Naive UI 视觉与动效规范', link: '/naive-ui-parity-and-motion' },
            { text: '演进路线', link: '/roadmap' }
          ]
        },
        {
          text: '组件文档',
          items: [
            { text: '浏览全部 129 个组件', link: '/components/' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/uxiew/fuckmp-ui' }
    ],

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 uxiew'
    }
  }
})
