# NTimelineItem

与 `NTimeline` 配对使用的单个时间线节点组件，支持五种 Naive UI 语义状态色、自定义色值、实线/虚线轴线及完整插槽扩展。

## 导入

```ts
import NTimelineItem from 'fuckmp-ui/timeline-item'
import type { TimelineItemProps } from 'fuckmp-ui/timeline-item/types'
```

## 说明与视觉动效

- 对齐 Naive UI 语义空心圆环：`default`（`#d0d0d6`）、`success`（`#18a058`）、`info`（`#2080f0`）、`warning`（`#f0a020`）、`error`（`#d03050`），状态变更时圆环边框色以 `0.25s var(--fmp-ui-bezier)` 平滑过渡。
- 连接线通过原生 `border-left` / `border-top` 实现，天然支持 `lineType="dashed"` 虚线预期节点。

## Props 与 v-model

- `type?: 'default' | 'success' | 'error' | 'warning' | 'info'`（默认 `'default'`）：节点圆环语义颜色类型。
- `title?: string`（默认 `''`）：节点主标题。
- `content?: string`（默认 `''`）：节点正文描述。
- `time?: string`（默认 `''`）：节点底部时间戳文案。
- `lineType?: 'default' | 'dashed'`（默认 `'default'`）：通向下一节点的轴线样式（实线或虚线）。
- `color?: string`（默认 `''`）：自定义圆环边框颜色（覆盖 `type` 预设色）。
- `last?: boolean`（默认 `false`）：标记为末尾节点（隐藏尾部延长连接线）。

## 事件与插槽

- 默认插槽：补充或替代 `content` 的自定义正文内容。
- 具名插槽 `#icon`：节点圆环内部的自定义标记或小图标。
- 具名插槽 `#header`：补充标题区内容。
- 具名插槽 `#footer`：补充时间戳区内容。

## 小程序适配与未支持 Web 属性

- 微信小程序无跨自定义组件宿主的 `:last-child` 选择器，请为最后一项添加 `last` 属性以隐藏末尾连接线。
- 未支持的 Naive UI props：`position`（双侧交替位置）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/timeline-item.vue)
