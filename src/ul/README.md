# NUl 无序列表

## 导入

```ts
import NUl from 'fuckmp-ui/ul'
import type { UlProps } from 'fuckmp-ui/ul/types'
```

## 说明与视觉动效

`NUl` 对齐 Naive UI `typography` 中的 `n-ul`，采用 `<template fmp-mode="inline">` 编译期展开为纵向 Flex 原生 `<view>` 列表容器，可与 `NLi` 零实例列表项组合使用。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/ul.vue](../../examples/ui-showcase/src/pages/ul.vue)。

## Props 与 v-model

- `alignText`：`boolean`，默认 `false`，为 `true` 时移除左侧 `16px` 缩进以对齐正文边界。

## 事件与插槽

- 插槽：`default` 默认插槽，承载 `NLi` 或文本条目节点。

## 小程序适配与未支持 Web 属性

- 微信小程序 WXSS 不支持 HTML `<ul>` 的原生 `list-style-type`，建议配合 `NLi` 渲染双引擎一致的项目符号。
- 未支持的 Naive UI props：`themeOverrides`（可通过 `NConfigProvider` CSS 变量覆盖）。
