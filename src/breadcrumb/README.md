# NBreadcrumb

层级路径面包屑容器组件，通过微信原生 `relations` 向子级 `NBreadcrumbItem` 统一分发分隔符配置。

## 导入

```ts
import NBreadcrumb from 'fuckmp-ui/breadcrumb'
import type { BreadcrumbProps } from 'fuckmp-ui/breadcrumb/types'
```

## 说明与视觉动效

- 对齐 Naive UI 面包屑排版：横向弹性折行布局，兼容长路径在移动端小屏下的自然换行而不截断尾部当前页标题。
- 配合 `NBreadcrumbItem` 提供轻盈的点击背景与文字高亮过渡反馈。

## Props 与 v-model

- `separator?: string`（默认 `'/'`）：面包屑各级之间的默认分隔符字符。

## 事件与插槽

- 默认插槽：放置若干 `<NBreadcrumbItem>` 子组件。

## 小程序适配与未支持 Web 属性

- 小程序无浏览器 `<a>` 标签与鼠标右键新标签页行为，页面跳转由 `NBreadcrumbItem` 的 `href`（调用 `wx.navigateTo`）或 `@click` 事件驱动。
- 未支持的 Naive UI props：`theme`、`theme-overrides`（请通过 `NConfigProvider` 或 CSS 变量定制）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/breadcrumb.vue)
