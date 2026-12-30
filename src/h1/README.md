# NH1 一级标题

## 导入

```ts
import NH1 from 'fuckmp-ui/h1'
import type { H1Props, HeadingPrefix, HeadingType } from 'fuckmp-ui/h1/types'
```

## 说明与视觉动效

`NH1` 对齐 Naive UI `typography` 中的 `n-h1`，采用 `<template fmp-mode="inline">` 在编译期直接展开为原生 `<view>`（零自定义组件实例开销），字号固定 `28px`、行高 `1.35`，支持 `prefix="bar"` 语义左侧竖条与 `alignText` 文本对齐。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/h1.vue](../../examples/ui-showcase/src/pages/h1.vue)。

## Props 与 v-model

- `type`：`'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'`，默认 `'default'`，控制 `prefix="bar"` 竖条语义色。
- `prefix`：`'bar' | ''`，默认 `''`，设为 `'bar'` 时渲染 `4px` 左侧装饰竖条。
- `alignText`：`boolean`，默认 `false`，与 `prefix="bar"` 配合时向左外移 `-16px` 对齐正文边界。

## 事件与插槽

- 插槽：`default` 默认插槽，承载标题文本或内联节点。

## 小程序适配与未支持 Web 属性

- 全程使用 `px` 绝对字号避免 Skyline 不支持的 `em` 相对单位，WebView 与 Skyline 排版一致。
- 未支持的 Naive UI props：`themeOverrides`（可通过 `NConfigProvider` CSS 变量覆盖）。
