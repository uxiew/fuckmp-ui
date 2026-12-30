# NP 段落排版

## 导入

```ts
import NP from 'fuckmp-ui/p'
import type { PProps, ParagraphDepth } from 'fuckmp-ui/p/types'
```

## 说明与视觉动效

`NP` 对齐 Naive UI `typography` 中的 `n-p`，通过 `<template fmp-mode="inline">` 编译期展开为带 `12px` 段后间距与 `1.65` 阅读行高的原生 `<view>`，支持 3 档阅读灰度深度。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/p.vue](../../examples/ui-showcase/src/pages/p.vue)。

## Props 与 v-model

- `depth`：`1 | 2 | 3`，默认 `1`，控制段落文本主次灰度层级。

## 事件与插槽

- 插槽：`default` 默认插槽，承载段落内文本节点。

## 小程序适配与未支持 Web 属性

- 编译期零实例展开为原生 `<view>`，WebView 与 Skyline 表现一致。
- 未支持的 Naive UI props：`themeOverrides`（可通过 `NConfigProvider` CSS 变量覆盖）。
