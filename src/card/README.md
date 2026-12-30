# NCard 卡片

## 导入

```ts
import NCard from 'fuckmp-ui/card'
import type { CardProps, CardSize } from 'fuckmp-ui/card/types'
```

## 说明与视觉动效

`NCard` 对齐 Naive UI `n-card`，提供 4 档间距规格、`segmented` 分段细边线、`hoverable` 悬浮阴影反馈、关闭淡出退场动画（`0.18s`），并通过编译期静态 `useSlots()` 自动按需挂载 `#cover`、`#header`、`#footer`、`#action` 包裹容器，未传对应插槽时彻底消除底部幽灵留白。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/card.vue](../../examples/ui-showcase/src/pages/card.vue)。

## Props 与 v-model

- `title`：`string`，默认 `''`，卡片标题。
- `size`：`'small' | 'medium' | 'large' | 'huge'`，默认 `'medium'`。
- `bordered`：`boolean`，默认 `true`，是否显示外边框。
- `embedded`：`boolean`，默认 `false`，浅灰嵌入底色。
- `closable`：`boolean`，默认 `false`，右上角显示关闭按钮。
- `segmented`：`boolean`，默认 `false`，开启头部、正文、页脚与操作区之间的 `1px` 分段边线。
- `hoverable`：`boolean`，默认 `false`，开启阴影浮起与轻触反馈。

## 事件与插槽

- `@close`：点击关闭按钮后触发。
- 插槽：`default` 默认正文插槽、`#cover` 顶部封面插槽、`#header` 自定义标题插槽、`#header-extra` 头部右侧附加插槽、`#footer` 页脚插槽、`#action` 底部操作栏插槽。

## 小程序适配与未支持 Web 属性

- 依托 `fuckmp` 静态 `useSlots()` 编译期插槽存在性折叠，在无虚拟 DOM 的前提下实现与 Vue 3 Web 端一致的条件插槽容器渲染。
- 未支持的 Naive UI props：`tag`、`header-style`、`content-style`、`footer-style`（对象形式分段 `segmented` 配置请使用布尔值 `segmented`）。
