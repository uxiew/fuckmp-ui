# NHr 水平分隔线

## 导入

```ts
import NHr from 'fuckmp-ui/hr'
import type { HrProps } from 'fuckmp-ui/hr/types'
```

## 说明与视觉动效

`NHr` 对齐 Naive UI `typography` 中的 `n-hr`，通过 `<template fmp-mode="inline">` 编译期展开为 `1px` 细边线原生 `<view>`，自动适配亮暗色 `--fmp-ui-border-color` 令牌。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/hr.vue](../../examples/ui-showcase/src/pages/hr.vue)。

## Props 与 v-model

- `dashed`：`boolean`，默认 `false`，是否使用虚线样式。

## 事件与插槽

- 无事件与插槽。

## 小程序适配与未支持 Web 属性

- 编译期直接展开为单节点 `<view>`，零运行时组件开销。
- 未支持的 Naive UI props：`themeOverrides`（可通过 `NConfigProvider` CSS 变量覆盖）。
