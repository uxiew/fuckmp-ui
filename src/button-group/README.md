# NButtonGroup 按钮组

## 导入

```ts
import NButtonGroup from 'fuckmp-ui/button-group'
import type { ButtonGroupProps, ButtonGroupSize } from 'fuckmp-ui/button-group/types'
```

## 说明与视觉动效

`NButtonGroup` 对齐 Naive UI `n-button-group`，使用 `<template fmp-mode="inline">` 编译期零实例展开为紧凑不换行 Flex 容器，规避微信小程序跨自定义组件宿主无法使用 `:first-child` / `:last-child` 选择器穿透的问题。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/button-group.vue](../../examples/ui-showcase/src/pages/button-group.vue)。

## Props 与 v-model

- `vertical`：`boolean`，默认 `false`，是否纵向堆叠按钮。
- `size`：`'tiny' | 'small' | 'medium' | 'large'`，默认 `'medium'`。

## 事件与插槽

- 插槽：`default` 默认插槽，承载一组 `NButton` 或操作项。

## 小程序适配与未支持 Web 属性

- 因微信自定义组件样式隔离限制了跨宿主伪类合并圆角，采用紧凑微间距排布在 WebView 与 Skyline 下均保持边缘清晰。
- 未支持的 Naive UI props：`themeOverrides`（请在外层使用 `NConfigProvider`）。
