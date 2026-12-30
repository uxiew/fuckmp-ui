# NAnchor 侧边导航

## 导入

```ts
import NAnchor from 'fuckmp-ui/anchor'
import type { AnchorContext, AnchorItem, AnchorProps, AnchorType } from 'fuckmp-ui/anchor/types'
```

## 说明与视觉动效

`NAnchor` 对标 Naive UI `n-anchor`，提供文档章节大纲与长表单分节目录导航。支持通过微信原生组件 `relations`（`provide('fmp-ui-anchor')`）协同驱动子级 `NAnchorLink`，也可直接传入 `items` 数组渲染；激活项呈现 `3px` 翠绿左侧竖条与 `10%` 透明浅绿底色平滑过渡。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/anchor.vue](../../examples/ui-showcase/src/pages/anchor.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string` | `''` | 当前激活锚点的 `href` 标识 |
| `items` | `AnchorItem[]` | `[]` | 可选数组驱动的目录条目列表 |
| `type` | `'rail' \| 'block'` | `'rail'` | 左侧导轨样式或色块样式 |
| `show-rail` (`showRail`) | `boolean` | `true` | 是否显示左侧竖向导轨线 |
| `show-background` (`showBackground`) | `boolean` | `true` | 激活条目是否渲染浅绿胶囊底色 |
| `affix` | `boolean` | `false` | 是否开启 `position: sticky` 吸顶 |
| `top` | `number` | `12` | `affix` 启用时的顶部间距（`px`） |

## 事件与插槽

- 事件：`@change`（激活锚点切换 `href: string`）。
- 插槽：默认插槽（放置 `NAnchorLink` 子组件列表）。

## 小程序适配与未支持 Web 属性

- 小程序无浏览器 URL `#hash` 自动锚点滚动，可在 `@change` 中配合 `<scroll-view :scroll-into-view="activeId">` 或 `wx.pageScrollTo` 实现章节定位。
- 未支持的 Naive UI props：`listen-to`、`bound`、`ignore-gap`、`offset-target`。
