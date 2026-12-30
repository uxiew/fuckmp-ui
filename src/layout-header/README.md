# NLayoutHeader 布局顶栏

## 导入

```ts
import NLayoutHeader from 'fuckmp-ui/layout-header'
import type { LayoutHeaderProps } from 'fuckmp-ui/layout-header/types'
```

## 说明与视觉动效

`NLayoutHeader` 对齐 Naive UI `n-layout-header`，采用 `<template fmp-mode="inline">` 编译期展开，支持底部分割线与深色反转配色。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/layout-header.vue](../../examples/ui-showcase/src/pages/layout-header.vue)。

## Props 与 v-model

- `bordered`：`boolean`，默认 `false`，是否显示底部分割线。
- `inverted`：`boolean`，默认 `false`，是否使用深色反转背景。

## 事件与插槽

- 插槽：`default` 默认插槽。

## 小程序适配与未支持 Web 属性

- 若需适配小程序系统状态栏与右上角胶囊避让，请使用专用导航栏组件 `NNavBar`。
- 未支持的 Naive UI props：`position="absolute"`（请配合 Flex 纵向布局或 `NAffix` 使用）。
