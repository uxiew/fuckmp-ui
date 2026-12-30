# NDivider

零运行时开销的分割线与章节标题分隔组件，声明 `<template fmp-mode="inline">` 在编译期直接内联展开为原生 `<view>`。

## 导入

```ts
import NDivider from 'fuckmp-ui/divider'
import type { DividerProps } from 'fuckmp-ui/divider/types'
```

## 说明与视觉动效

- 分割线颜色对齐 Naive UI 默认浅色 `rgb(239, 239, 245)`，支持实线/虚线、水平/垂直方向以及带文字标题的左/中/右排布。
- 采用 `fmp-mode="inline"` 编译期内联模式，在小程序页面中不注册自定义组件实例、不产生额外 JS 包体积或组件树层级开销（纯静态展示组件，无状态过渡）。

## Props 与 v-model

- `dashed?: boolean`（默认 `false`）：是否使用虚线分割线。
- `vertical?: boolean`（默认 `false`）：是否渲染为行内垂直短分割线。
- `titlePlacement?: 'left' | 'right' | 'center'`（默认 `'center'`）：存在默认插槽标题文本时的水平停靠位置。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：水平分割线中间（或左/右侧）嵌入的标题文案。

## 小程序适配与未支持 Web 属性

- 因采用 `fmp-mode="inline"` 编译期内联，调用点不可挂载未在 `DividerProps` 中声明的自定义未知属性（编译器会在构建期直接报错拦截）。
- 未支持的 Naive UI props：`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/divider.vue)
