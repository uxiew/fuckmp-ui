# NBlockquote 引用块

## 导入

```ts
import NBlockquote from 'fuckmp-ui/blockquote'
import type { BlockquoteProps } from 'fuckmp-ui/blockquote/types'
```

## 说明与视觉动效

`NBlockquote` 对齐 Naive UI `n-blockquote`，采用 `<template fmp-mode="inline">` 编译期展开为带 `4px` 左侧竖条的原生 `<view>`，零组件实例开销。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/blockquote.vue](../../examples/ui-showcase/src/pages/blockquote.vue)。

## Props 与 v-model

- `alignText`：`boolean`，默认 `false`，是否将左侧边条外移 `-16px` 以对齐正文左边界。

## 事件与插槽

- 插槽：`default` 默认插槽，承载引用文本内容。

## 小程序适配与未支持 Web 属性

- 将 Web `<blockquote>` 语义元素静态映射为原生 `<view>`，双引擎表现一致。
- 未支持的 Naive UI props：`themeOverrides`（请通过外层容器样式覆盖）。
