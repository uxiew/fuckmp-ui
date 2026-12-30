# NOl 有序列表

## 导入

```ts
import NOl from 'fuckmp-ui/ol'
import type { OlProps } from 'fuckmp-ui/ol/types'
```

## 说明与视觉动效

`NOl` 对齐 Naive UI `typography` 中的 `n-ol`，通过 `<template fmp-mode="inline">` 编译期展开为纵向 Flex 原生 `<view>` 有序列表容器，可配合 `NLi` 的 `marker="1."` 定制序号。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/ol.vue](../../examples/ui-showcase/src/pages/ol.vue)。

## Props 与 v-model

- `alignText`：`boolean`，默认 `false`，为 `true` 时移除左侧 `16px` 缩进以对齐正文左边界。

## 事件与插槽

- 插槽：`default` 默认插槽，承载 `NLi` 或编号条目节点。

## 小程序适配与未支持 Web 属性

- 小程序无 CSS `counter-increment` / `<ol start>` 原生列表编号，可通过 `<NLi marker="1.">` 显式传入序号。
- 未支持的 Naive UI props：`start`、`reversed`、`type`（HTML `<ol>` 专属属性）。
