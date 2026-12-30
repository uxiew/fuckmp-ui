# NProgress

线形进度条组件，色彩状态、百分比内嵌/外置排版以及处理中流光动画全面对齐 Naive UI `NProgress`。

## 导入

```ts
import NProgress from 'fuckmp-ui/progress'
import type { ProgressIndicatorPlacement, ProgressProps, ProgressStatus } from 'fuckmp-ui/progress/types'
```

## 说明与视觉动效

- 默认占满父容器宽度，未激活轨道色 `rgb(239, 239, 245)`；默认与 `info` 填充色为 `#2080f0`，`success` 为 `#18a058`，`warning` 为 `#f0a020`，`error` 为 `#d03050`。
- **平滑推进与 `processing` 流光扫光**：百分比变化时填充条通过 `width .3s var(--fmp-ui-bezier)` 与 `background-color .3s` 连续丝滑伸缩；开启 `processing` 后，填充条内部叠加自左向右循环扫过的半透明白光渐变关键帧（`@keyframes fmp-ui-progress-sweep`），在 WebView 与 Skyline 下均零卡顿。

## Props 与 v-model

- `percentage?: number`（默认 `0`）：当前进度百分比，内部自动钳制在 `0..100` 区间。
- `status?: 'default' | 'success' | 'error' | 'warning' | 'info'`（默认 `'default'`）：进度条语义状态色。
- `processing?: boolean`（默认 `false`）：是否开启流光扫光处理中动画。
- `indicatorPlacement?: 'outside' | 'inside'`（默认 `'outside'`）：百分比文字显示在轨道右侧外部还是填充条内部右端（`'inside'` 且 `height <= 8` 时自动将轨道高度提升至 `16px` 以容纳白字）。
- `showIndicator?: boolean`（默认 `true`）：是否显示百分比数值指示器。
- `height?: number`（默认 `8`）：进度轨道高度（单位 `px`）。

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 流光遮罩层使用显式 `top/right/bottom/left: 0` 与标准 `translateX` 关键帧，不依赖 SVG 滤镜或 Canvas，Skyline 原生硬件加速。
- 未支持的 Naive UI props：`type`（暂不提供 `circle` / `dashboard` / `multiple-circle` 环形进度，仅专注线形 `line`）、`color`、`rail-color`、`stroke-width`（请使用 `height`）、`unit`、`border-radius`、`fill-border-radius`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/progress.vue)
