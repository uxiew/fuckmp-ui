# NSpace

零运行时开销的弹性间距排版容器，声明 `<template fmp-mode="inline">` 在编译期直接内联展开为原生 Flex `<view>`，行列间距默认值严格对齐 Naive UI `NSpace`。

## 导入

```ts
import NSpace from 'fuckmp-ui/space'
import type { SpaceProps } from 'fuckmp-ui/space/types'
```

## 说明与视觉动效

- 预设间距严格对齐 Naive UI：`small` 为 `4px 8px`（行距 × 列距）、`medium`（默认）为 `8px 12px`、`large` 为 `12px 16px`；传入数字时同时作为行列 `gap` 像素值。
- 采用 `fmp-mode="inline"` 编译期内联：静态属性在编译期直接折叠为静态内联 `style` 字符串（零 WXS、零自定义组件节点、零额外 JS），不仅性能完全等同手写原生 `<view>`，也彻底规避了小程序自定义组件额外包裹层破坏 Flex 子项对齐的顽疾。

## Props 与 v-model

- `size?: number | 'small' | 'medium' | 'large'`（默认 `'medium'`）：子项之间的行列间距。
- `vertical?: boolean`（默认 `false`）：是否改为纵向（`column`）堆叠排列。
- `reverse?: boolean`（默认 `false`）：是否反转主轴排列顺序（`row-reverse` / `column-reverse`）。
- `align?: '' | 'start' | 'end' | 'center' | 'baseline' | 'stretch'`（默认 `''`，横向默认 `stretch`，纵向默认 `flex-start`）：交叉轴对齐方式。
- `justify?: 'start' | 'end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'`（默认 `'start'`）：主轴分布对齐方式。
- `wrap?: boolean`（默认 `true`）：空间不足时是否自动换行。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：需要按统一间距排布的子元素列表。

## 小程序适配与未支持 Web 属性

- 支持在调用标签上直接透传原生 `style` 与 `class`；传入未在 `SpaceProps` 声明的非法属性会在编译期直接报错提示。
- 未支持的 Naive UI props：`[horizontal, vertical]` 二元组间距重载、`item-style`、`item-class`、`inline`、`wrap-item`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/space.vue)
