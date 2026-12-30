# NRate

星级评分组件，支持整星与半星点选、再次点击清零、动态星数以及 `NFormItem` 表单联动，默认配色与弹性缩放反馈对齐 Naive UI `NRate`。

## 导入

```ts
import NRate from 'fuckmp-ui/rate'
import type { RateProps, RateSize } from 'fuckmp-ui/rate/types'
```

## 说明与视觉动效

- 默认激活星级采用 Naive UI 暖黄 `#f0a020`，未点亮星级为 `#e0e0e6`；动态星数 `1..count` 通过编译器 WXS `wxsH.range(count)` 原生渲染。
- **半星覆盖与点击回弹动效**：开启 `allowHalf` 后，每颗星自动划分为左右两个精确触控半区并通过 `50%` 宽度裁剪平滑点亮左半星；每次点选星级都会触发双相位交替缩放弹跳关键帧（`@keyframes fmp-ui-rate-pop-a / b`，`scale(1) -> scale(1.24) -> scale(1)`）与色彩过渡。

## Props 与 v-model

- `v-model:value`（`number`，默认 `0`）：当前评分数值（`allowHalf` 开启时支持 `0.5` 步进如 `3.5`）。
- `count?: number`（默认 `5`）：星星总颗数。
- `size?: 'small' | 'medium' | 'large' | number`（默认继承 `NFormItem` 或 `'medium'`，对应 `16 / 20 / 24 px`，或直接传像素数字）：星星字号尺寸。
- `allowHalf?: boolean`（默认 `false`）：是否启用半星点选与半星展示。
- `readonly?: boolean`（默认 `false`）：只读展示模式（不降低透明度，但忽略点击修改）。
- `disabled?: boolean`（默认 `false`）：禁用模式（半透明显示并忽略点击，自动继承 `NFormItem` 禁用态）。
- `clearable?: boolean`（默认 `false`）：再次点击当前相同分值时是否将评分清零为 `0`。
- `color?: string`（默认 `''`，使用 `#f0a020`）：自定义点亮星星的颜色。

## 事件与插槽

- 事件：分值变化时通过 `v-model:value`（`update:value`）回写最新数值，并自动通知外层 `NFormItem` 触发 `change` 校验。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 双相位动画类名（`--pop-a` / `--pop-b`）确保连续重复点击同一颗星（例如开启 `clearable` 反复点亮/清零）时也能稳定重触发 CSS `@keyframes`，无需 `requestAnimationFrame` 强制重排。
- 未支持的 Naive UI props：`default-value`、`on-activate`（小程序触屏无鼠标悬停预览态）、`theme`、`theme-overrides`（暂不提供自定义图标作用域插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/rate.vue)
