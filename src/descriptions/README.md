# NDescriptions

成组展示只读键值字段的描述列表容器，采用双引擎兼容的 Flex 网格 + `#fafafc` 表头底色还原 Naive UI 详情卡片质感。

## 导入

```ts
import NDescriptions from 'fuckmp-ui/descriptions'
import type { DescriptionsProps } from 'fuckmp-ui/descriptions/types'
```

## 说明与视觉动效

- 对齐 Naive UI Light 令牌：无边框模式下紧凑清爽，开启 `bordered` 后自动生成 `#efeff5` `1px` 细线网格与浅灰标签底色 `#fafafc`。
- 通过微信原生 `relations` 将 `bordered`、`labelPlacement`、`labelAlign`、`size`、`separator` 实时同步给所有子级 `NDescriptionsItem`。

## Props 与 v-model

- `title?: string`（默认 `''`）：描述列表顶部主标题。
- `column?: number`（默认 `2`）：每行排列的默认总列数（若改为非 `2` 列，请同步在子项 `NDescriptionsItem` 传入相同 `cols`）。
- `bordered?: boolean`（默认 `false`）：是否渲染网格边框与标签灰底。
- `labelPlacement?: 'top' | 'left'`（默认 `'top'`）：字段标签位于数值上方还是左侧。
- `labelAlign?: 'left' | 'center' | 'right'`（默认 `'left'`）：字段标签文本对齐方式。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：单元格字号与内边距尺寸。
- `separator?: string`（默认 `':'`）：无边框且 `labelPlacement="left"` 时跟在标签后的分隔符。

## 事件与插槽

- 默认插槽：放置若干 `<NDescriptionsItem>` 字段项。
- 具名插槽 `#header`：当传入 `title` 时位于标题右侧的补充操作区。

## 小程序适配与未支持 Web 属性

- 小程序无原生 HTML `<table>/<tr>/<td>`，且 Skyline 不支持 `display: grid`，因此采用 Flex 百分比宿主宽度实现多列与跨列合并。
- 未支持的 Naive UI props：`label-style`、`content-style`、`label-class`、`content-class`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/descriptions.vue)
