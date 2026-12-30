# NEllipsis

单行与多行文本省略组件，在底层 `<text>` 节点同时绑定 Skyline 原生 `max-lines` 与 WebView `-webkit-line-clamp`，并支持点击展开/收起全文。

## 导入

```ts
import NEllipsis from 'fuckmp-ui/ellipsis'
import type { EllipsisProps, EllipsisExpandTrigger } from 'fuckmp-ui/ellipsis/types'
```

## 说明与视觉动效

- **双引擎真省略号兼容**：在微信 Skyline（`glass-easel`）引擎中，`text-overflow: ellipsis` 写在 `<view>` 上会失效；本组件统一通过 `text` 属性驱动原生 `<text :max-lines="...">` 配合 `-webkit-line-clamp` 实现双引擎一致截断。
- 设置 `expandTrigger="click"` 后，用户轻触即可切换完整全文与截断态，并同步更新 `v-model:expanded`。

## Props 与 v-model

- `v-model:expanded`（`boolean`，默认 `false`）：当前是否处于展开全文状态。
- `text?: string`（默认 `''`）：需要截断展示的文本内容（推荐使用该属性以确保由原生 `<text>` 渲染）。
- `lineClamp?: number`（默认 `1`）：最大保留行数（`1` 为单行省略，`>= 2` 为多行省略）。
- `expandTrigger?: 'click' | ''`（默认 `''`）：设为 `'click'` 时允许点击切换展开与收起。

## 事件与插槽

- 事件 `@click`：点击组件时触发。
- 事件 `@expand-change`：展开/收起状态切换时触发，参数为 `boolean`。
- 默认插槽：自定义补充内联节点。

## 小程序适配与未支持 Web 属性

- 小程序无鼠标悬停（Hover），因此 Web 端悬停自动弹出 Tooltip 改为移动端更自然的 `expandTrigger="click"` 原地展开或搭配 `NPopover` 使用。
- 未支持的 Naive UI props：`tooltip`（请搭配 `NPopover` 的 `theme="dark"` 模式实现气泡提示）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/ellipsis.vue)
