# NDescriptionsItem

与 `NDescriptions` 配对使用的单个字段单元格组件，借助 `:fmp-host-style` 编译期百分比算术折叠在宿主节点上直接实现跨列合并。

## 导入

```ts
import NDescriptionsItem from 'fuckmp-ui/descriptions-item'
import type { DescriptionsItemProps } from 'fuckmp-ui/descriptions-item/types'
```

## 说明与视觉动效

- 自动继承父级 `NDescriptions` 的 `bordered`、`labelPlacement`、`labelAlign`、`size` 与 `separator` 设置，有边框时渲染 `#fafafc` 标签区与 `#ffffff` 内容区分隔线。
- 传入静态 `:span="2"` 与 `:cols="2"` 时，`fuckmp` 编译器在编译期将宿主样式静态折叠为 `width: 100%;`，无需运行时布局重算。

## Props 与 v-model

- `label?: string`（默认 `''`）：字段标签文字。
- `value?: string | number`（默认 `''`）：字段展示值（复杂组件内容可改用默认插槽）。
- `span?: number`（默认 `1`）：当前字段跨越的列数。
- `cols?: number`（默认 `2`）：计算宿主百分比宽度的总列数基数（当父级 `NDescriptions` 修改了 `column` 时请保持一致）。

## 事件与插槽

- 默认插槽：自定义字段值区域内容（如嵌入 `NTag`、`NBadge` 等组件）。
- 具名插槽 `#label`：自定义补充字段标签区域内容。

## 小程序适配与未支持 Web 属性

- 微信小程序自定义组件宿主 `<n-descriptions-item>` 是 Flex 行的直接子项，因此跨列宽度通过 `:fmp-host-style` 直接作用于宿主节点。
- 未支持的 Naive UI props：`label-style`、`content-style`、`label-class`、`content-class`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/descriptions-item.vue)
