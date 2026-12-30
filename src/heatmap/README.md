# NHeatmap 热力图

## 导入

```ts
import NHeatmap from 'fuckmp-ui/heatmap'
import type { HeatmapDatum, HeatmapProps } from 'fuckmp-ui/heatmap/types'
```

## 说明与视觉动效

`NHeatmap` 对标 Naive UI `n-heatmap`，提供类似打卡日历与构建活跃度的 7 行周矩阵热力视图。外层嵌套横向 `<scroll-view scroll-x>` 以适应手机窄屏，点击任意单元格呈现 `scale(1.18)` 描边聚焦微动效并在底部即时回显日期与指标。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/heatmap.vue](../../examples/ui-showcase/src/pages/heatmap.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `HeatmapDatum[]` | `[]` | 按日有序的数据列表（`{ date: string; value: number }`） |
| `weeks` | `number` | `14` | 展示周列数（`4 ~ 53`） |
| `colors` | `string[]` | `['#ebedf0', ...]` | 从 0 到峰值对应的色阶数组 |
| `show-week-labels` (`showWeekLabels`) | `boolean` | `true` | 是否显示左侧星期刻度 |
| `show-color-indicator` (`showColorIndicator`) | `boolean` | `true` | 是否显示右下角「少 → 多」色阶图例 |
| `less-text` (`lessText`) | `string` | `'少'` | 低活跃端文字 |
| `more-text` (`moreText`) | `string` | `'多'` | 高活跃端文字 |
| `unit` | `string` | `'次活跃'` | 点击明细数值后缀单位 |

## 事件与插槽

- 事件：`@cell-click` / `@cellClick`（点击热力格触发，载荷 `datum: HeatmapDatum`）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 针对移动端无 `hover` 特点，将 Web 端逐格浮动 Tooltip 改造为底部固定摘要栏 + 单元格描边放大反馈，避免成百上千个 Popover 实例污染页面。
- 未支持的 Naive UI props：`tooltip`（浮层配置对象）、`x-gap`、`y-gap`。
