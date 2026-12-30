# NProgress 进度条

## 导入

```ts
import NProgress from 'fuckmp-ui/progress'
import type {
  ProgressIndicatorPlacement,
  ProgressProps,
  ProgressStatus,
  ProgressType
} from 'fuckmp-ui/progress/types'
```

## 说明与视觉动效

`NProgress` 对齐 Naive UI `n-progress`，支持 `line` 线形、`circle` 环形与 `dashboard` 缺口仪表盘三种形态：线形采用 `0.3s var(--fmp-ui-bezier)` 宽度过渡与 `processing` 流光扫掠；环形与仪表盘采用纯 CSS `conic-gradient` 扇区 + 内圆遮罩，零 `<canvas>` / `<svg>` 依赖，在 WebView 与 Skyline (`glass-easel`) 双引擎一致渲染。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/progress.vue](../../examples/ui-showcase/src/pages/progress.vue)。

## Props 与 v-model

- `type`：`'line' | 'circle' | 'dashboard'`，默认 `'line'`，进度条形态。
- `percentage`：`number`，默认 `0`，范围 `0..100`。
- `status`：`'default' | 'success' | 'error' | 'warning' | 'info'`，默认 `'default'`。
- `processing`：`boolean`，默认 `false`，线形进度条流光动画。
- `indicatorPlacement`：`'outside' | 'inside'`，默认 `'outside'`，线形百分比指示器位置。
- `showIndicator`：`boolean`，默认 `true`，是否展示进度数值。
- `height`：`number`，默认 `8`，线形轨道高度（`px`）。
- `strokeWidth`：`number`，默认 `7`，环形/仪表盘圆环粗细比例。
- `color`：`string`，默认 `''`，自定义填充色。
- `railColor`：`string`，默认 `''`，自定义轨道底色。
- `unit`：`string`，默认 `'%'`，百分比单位文本。
- `gapDegree`：`number`，默认 `75`，`type="dashboard"` 底部缺口角度（`0..180`）。

## 事件与插槽

- 插槽：`default` 默认插槽，自定义进度指示器内容（通过 `useSlots()` 自动按需切换默认百分比文字）。

## 小程序适配与未支持 Web 属性

- 采用 `fmp-host-style-expr` 为 `line` 自动设置 `width: 100%`，为 `circle` / `dashboard` 自动设置收缩尺寸以便在横向 `NSpace` 中并排展示。
- 未支持的 Naive UI props：`multiple-circle`（多圈同心环）、`offset-degree`、`indicator-text-color`、`border-radius`、`fill-border-radius`。
