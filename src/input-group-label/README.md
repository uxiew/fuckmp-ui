# NInputGroupLabel 输入框组标签

## 导入

```ts
import NInputGroupLabel from 'fuckmp-ui/input-group-label'
import type { InputGroupLabelProps, InputGroupLabelSize } from 'fuckmp-ui/input-group-label/types'
```

## 说明与视觉动效

`NInputGroupLabel` 对齐 Naive UI `n-input-group-label`，采用 `<template fmp-mode="inline">` 编译期展开，`small` / `medium` / `large` 三档高度（`28px` / `34px` / `40px`）与 `NInput` 完全一致。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/input-group-label.vue](../../examples/ui-showcase/src/pages/input-group-label.vue)。

## Props 与 v-model

- `size`：`'small' | 'medium' | 'large'`，默认 `'medium'`。
- `bordered`：`boolean`，默认 `true`，是否显示浅灰外边框。

## 事件与插槽

- 插槽：`default` 默认插槽，放置协议头、区号或单位文本。

## 小程序适配与未支持 Web 属性

- 编译期静态折叠字号、高度与边框，零自定义组件实例开销。
- 未支持的 Naive UI props：`themeOverrides`（请在外层自定义样式或使用 `NConfigProvider`）。
