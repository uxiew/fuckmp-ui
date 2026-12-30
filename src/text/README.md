# NText 文本排版

## 导入

```ts
import NText from 'fuckmp-ui/text'
import type { TextDepth, TextProps, TextType } from 'fuckmp-ui/text/types'
```

## 说明与视觉动效

`NText` 对齐 Naive UI `typography` 中的 `n-text`，直接基于微信原生 `<text>` 实现语义状态色、3 档灰度深度、加粗、斜体、下划线、删除线与行内代码胶囊，全部尺寸使用 `px` 避免 Skyline 不支持的 `em` 单位。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/text.vue](../../examples/ui-showcase/src/pages/text.vue)。

## Props 与 v-model

- `text`：`string`，默认 `''`。
- `type`：`'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'`，默认 `'default'`。
- `depth`：`1 | 2 | 3`，默认 `1`，默认色下的主次灰度层级。
- `strong`：`boolean`，默认 `false`，加粗。
- `italic`：`boolean`，默认 `false`，斜体。
- `underline`：`boolean`，默认 `false`，下划线。
- `strikethrough`：`boolean`，默认 `false`，删除线（对应 Web 版 `delete`，避免 WXML 关键字冲突）。
- `code`：`boolean`，默认 `false`，行内代码胶囊样式。
- `selectable`：`boolean`，默认 `false`，开启原生文本长按选中。

## 事件与插槽

- 插槽：`default` 默认插槽，可传入内联文字。

## 小程序适配与未支持 Web 属性

- `text-decoration` 严格作用在微信原生 `<text>` 节点上，确保 Skyline 正常渲染下划线与删除线。
- 未支持的 Naive UI props：`tag`（小程序无任意 HTML DOM 标签切换，固定渲染原生 `<text>`）。
