# NLi 列表项

## 导入

```ts
import NLi from 'fuckmp-ui/li'
import type { LiProps } from 'fuckmp-ui/li/types'
```

## 说明与视觉动效

`NLi` 对齐 Naive UI `typography` 中的 `n-li`，通过 `<template fmp-mode="inline">` 编译期展开为双列悬挂缩进 Flex 行，解决小程序 `<view>` 缺少 `display: list-item` 的跨引擎差异。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/li.vue](../../examples/ui-showcase/src/pages/li.vue)。

## Props 与 v-model

- `marker`：`string`，默认 `'•'`，左侧项目符号或序号文本（如 `'1.'`、`'✓'`）。

## 事件与插槽

- 插槽：`default` 默认插槽，承载列表项正文。

## 小程序适配与未支持 Web 属性

- 采用固定宽度前缀 `<text>` + `flex: 1` 内容容器实现多行悬挂对齐，WebView 与 Skyline 表现一致。
- 未支持的 Naive UI props：`value`（HTML `<li value>` 编号属性，请改用 `marker`）。
