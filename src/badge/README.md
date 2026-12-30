# NBadge

右上角计数、状态圆点与脉冲提醒徽标组件，默认主色与溢出截断规则对齐 Naive UI `NBadge`。

## 导入

```ts
import NBadge from 'fuckmp-ui/badge'
import type { BadgeProps, BadgeType } from 'fuckmp-ui/badge/types'
```

## 说明与视觉动效

- 默认采用 Naive UI 错误红 `#d03050` 胶囊（支持切换 `info` / `success` / `warning` / `default`），数值超出 `max` 时自动格式化为 `{max}+`。
- **弹出与收起过渡**：当存在有效徽标内容而 `show` 在 `true / false` 间切换时，徽标节点常驻并通过 `transform: scale(0) <-> scale(1)` 与 `opacity`（`.22s var(--fmp-ui-bezier)`）平滑缩放显隐。
- **呼吸脉冲波纹**：开启 `processing` 时，徽标外围叠加循环扩散淡出的同色圆环关键帧（`@keyframes fmp-ui-badge-wave`）。

## Props 与 v-model

- `value?: string | number`（默认 `''`）：徽标展示的数值或短文本。
- `max?: number`（默认 `99`）：数值封顶阈值，超出显示 `99+`。
- `dot?: boolean`（默认 `false`）：是否仅展示 `8 × 8 px` 无文字小圆点。
- `processing?: boolean`（默认 `false`）：是否开启外圈脉冲波纹动画。
- `show?: boolean`（默认 `true`）：受控显隐徽标（带缩放淡入淡出过渡）。
- `showZero?: boolean`（默认 `false`）：当 `value` 为 `0` 时是否仍然显示。
- `type?: 'default' | 'success' | 'error' | 'warning' | 'info'`（默认 `'error'`）：徽标语义配色。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：被徽标包裹标记的目标元素（如 `NAvatar`、`NButton` 或图标容器）；不传插槽时可独立行内展示。

## 小程序适配与未支持 Web 属性

- 脉冲外环使用显式 `top/right/bottom/left: 0` 替代 `inset: 0`，确保 WebView 与 Skyline 定位完全一致。
- 未支持的 Naive UI props：`color`、`offset`、`theme`、`theme-overrides`（不提供 `#value` 插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/badge.vue)
