# NFlex 弹性布局

## 导入

```ts
import NFlex from 'fuckmp-ui/flex'
import type { FlexProps, FlexSize } from 'fuckmp-ui/flex/types'
```

## 说明与视觉动效

`NFlex` 对齐 Naive UI `n-flex`，采用 `<template fmp-mode="inline">` 编译期零实例展开为单个原生 `<view>`，不产生自定义组件节点与运行时 JS 开销。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/flex.vue](../../examples/ui-showcase/src/pages/flex.vue)。

## Props 与 v-model

- `size`：`'small' | 'medium' | 'large' | number`，默认 `'medium'`（对应 `4px 8px`、`8px 12px`、`12px 16px` 或自定义像素值）。
- `vertical`：`boolean`，默认 `false`，是否纵向排列。
- `reverse`：`boolean`，默认 `false`，是否反向排列。
- `justify`：`string`，默认 `'start'`（自动映射 `'flex-start'` / `'flex-end'` 等标准 Flex 主轴值）。
- `align`：`string`，默认 `''`（按方向自动回退 `'flex-start'` 或 `'stretch'`）。
- `wrap`：`boolean`，默认 `true`，横向模式下是否允许换行。

## 事件与插槽

- 插槽：`default` 默认插槽，承载任意弹性子项。

## 小程序适配与未支持 Web 属性

- 双引擎均编译为 `display: flex; box-sizing: border-box;`，静态字面量属性在编译期直接折叠为纯内联样式字符串。
- 未支持的 Naive UI props：`inline`（Skyline 推荐统一使用块级 `flex` 容器）、`[number, number]` 数组元组间距（请用预设档位或单数值 `size`）。
