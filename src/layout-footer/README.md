# NLayoutFooter 布局底栏

## 导入

```ts
import NLayoutFooter from 'fuckmp-ui/layout-footer'
import type { LayoutFooterProps } from 'fuckmp-ui/layout-footer/types'
```

## 说明与视觉动效

`NLayoutFooter` 对齐 Naive UI `n-layout-footer`，采用 `<template fmp-mode="inline">` 编译期展开为页脚信息容器。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/layout-footer.vue](../../examples/ui-showcase/src/pages/layout-footer.vue)。

## Props 与 v-model

- `bordered`：`boolean`，默认 `false`，是否显示顶部边线。
- `inverted`：`boolean`，默认 `false`，是否启用深色反转背景。

## 事件与插槽

- 插槽：`default` 默认插槽。

## 小程序适配与未支持 Web 属性

- 编译期内联展开为单层原生 `<view>`。
- 未支持的 Naive UI props：`position="absolute"`（请结合 `NLayout` 纵向弹性流排布）。
