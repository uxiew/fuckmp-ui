# NLayout 页面布局

## 导入

```ts
import NLayout from 'fuckmp-ui/layout'
import type { LayoutProps, LayoutSiderPlacement } from 'fuckmp-ui/layout/types'
```

## 说明与视觉动效

`NLayout` 对齐 Naive UI `n-layout`，采用 `<template fmp-mode="inline">` 零组件实例内联展开，可搭配 `NLayoutHeader`、`NLayoutContent`、`NLayoutFooter` 与 `NLayoutSider` 组装后台或平板分栏界面。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/layout.vue](../../examples/ui-showcase/src/pages/layout.vue)。

## Props 与 v-model

- `hasSider`：`boolean`，默认 `false`，子项包含 `NLayoutSider` 时设为 `true` 切换为横向排布。
- `embedded`：`boolean`，默认 `false`，嵌入式浅灰底色模式。
- `siderPlacement`：`'left' | 'right'`，默认 `'left'`，侧边栏位置。

## 事件与插槽

- 插槽：`default` 默认插槽。

## 小程序适配与未支持 Web 属性

- 编译期直接静态折叠为原生 Flex `<view>`，不增加页面组件树层级。
- 未支持的 Naive UI props：`nativeScrollbar`、`scrollbarProps`（需要限高滚动时请在内部嵌套 `NScrollbar`）。
