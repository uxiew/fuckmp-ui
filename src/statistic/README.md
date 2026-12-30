# NStatistic

用于仪表盘与数据卡片的统计数值组件，默认开启 `tabular-nums` 等宽数字排版并与 `NNumberAnimation` 无缝组合。

## 导入

```ts
import NStatistic from 'fuckmp-ui/statistic'
import type { StatisticProps } from 'fuckmp-ui/statistic/types'
```

## 说明与视觉动效

- 对齐 Naive UI 数据指标字阶：顶部 `13px` `rgb(118, 124, 130)` 辅助标题，主数值采用 `24px` `font-weight: 500` 基线对齐排版。
- 默认开启 `font-variant-numeric: tabular-nums`，与 `NNumberAnimation` 组合跳动时数字宽度恒定不抖动。

## Props 与 v-model

- `label?: string`（默认 `''`）：指标标题文案。
- `value?: string | number`（默认 `''`）：静态展示数值（若在默认插槽中放置 `NNumberAnimation`，可不传 `value`）。
- `prefix?: string`（默认 `''`）：数值前缀文本（如货币符号 `'¥'`）。
- `suffix?: string`（默认 `''`）：数值后缀单位文本（如 `'%'`、`'ms'`）。
- `tabularNums?: boolean`（默认 `true`）：是否启用等宽数字特性以防止动态刷新抖动。

## 事件与插槽

- 默认插槽：自定义主数值内容（推荐嵌入 `<NNumberAnimation />`）。
- 具名插槽 `#label`：自定义指标标题补充节点。
- 具名插槽 `#prefix`：自定义前缀图标或标签。
- 具名插槽 `#suffix`：自定义后缀单位或趋势角标。

## 小程序适配与未支持 Web 属性

- 前后缀同时提供轻量字符串属性（`prefix` / `suffix`）与同名具名插槽，简单文本无需多写 `<template #suffix>`。
- 未支持的 Naive UI props：`theme`、`theme-overrides`（请通过 `NConfigProvider` 或 CSS 变量定制）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/statistic.vue)
