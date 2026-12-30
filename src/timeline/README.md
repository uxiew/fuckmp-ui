# NTimeline

按时间先后呈现日志、物流或审批流的时间线容器组件，通过微信原生 `relations` 向子级 `NTimelineItem` 同步纵向/横向方向与圆环尺寸。

## 导入

```ts
import NTimeline from 'fuckmp-ui/timeline'
import type { TimelineProps, TimelineSize } from 'fuckmp-ui/timeline/types'
```

## 说明与视觉动效

- 对齐 Naive UI 空心圆环与细轴视觉：`medium` 默认 `14px` 节点圆环，`large` 为 `18px`，配 `#e0e0e6` 连接轴线。
- 支持纵向流式与横向等宽两种排布方向，子项状态色切换时圆环边框色以 `0.25s var(--fmp-ui-bezier)` 平滑流转。

## Props 与 v-model

- `horizontal?: boolean`（默认 `false`）：是否改为水平横向时间线排布。
- `size?: 'medium' | 'large'`（默认 `'medium'`）：时间线节点圆环与标题字阶尺寸。
- `iconSize?: number`（默认 `0`）：自定义圆环像素直径（`> 0` 时覆盖 `size` 默认直径）。

## 事件与插槽

- 默认插槽：放置若干 `<NTimelineItem>` 时间线节点。

## 小程序适配与未支持 Web 属性

- 横向模式下请为最后一个 `<NTimelineItem>` 加上 `last` 属性以隐藏末尾延长线。
- 未支持的 Naive UI props：`item-placement`（如左右交替时间轴，移动端窄屏统一单侧对齐可读性更佳）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/timeline.vue)
