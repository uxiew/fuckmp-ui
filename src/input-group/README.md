# NInputGroup 输入框组

## 导入

```ts
import NInputGroup from 'fuckmp-ui/input-group'
import type { InputGroupProps } from 'fuckmp-ui/input-group/types'
```

## 说明与视觉动效

`NInputGroup` 对齐 Naive UI `n-input-group`，使用 `<template fmp-mode="inline">` 编译期零实例展开为满宽不换行弹性行，可组合 `NInputGroupLabel`、`NInput`、`NSelect` 与 `NButton`。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/input-group.vue](../../examples/ui-showcase/src/pages/input-group.vue)。

## Props 与 v-model

- `vertical`：`boolean`，默认 `false`，是否改为纵向排列。

## 事件与插槽

- 插槽：`default` 默认插槽。

## 小程序适配与未支持 Web 属性

- 采用 `display: flex; width: 100%;` 替代 Web `inline-flex`，兼容 Skyline 布局模型。
- 未支持的 Naive UI props：无（上游 `inputGroupProps` 为纯容器，本组件额外提供可选 `vertical`）。
