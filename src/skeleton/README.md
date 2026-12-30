# NSkeleton

内容加载前的骨架屏占位组件，支持多行文本块、圆角胶囊、正圆头像与自定义宽高，呼吸闪烁节奏对齐 Naive UI `NSkeleton`。

## 导入

```ts
import NSkeleton from 'fuckmp-ui/skeleton'
import type { SkeletonProps, SkeletonSize } from 'fuckmp-ui/skeleton/types'
```

## 说明与视觉动效

- 默认浅灰占位色 `#eeeef2`，开启 `animated`（默认开启）时通过 `@keyframes fmp-ui-skeleton-pulse`（`1.6s ease-in-out infinite`）执行柔和的不透明度呼吸闪烁。
- 多行重复 `repeat` 通过编译器 WXS `wxsH.range(repeatCount)` 在视图层直接展开，无需业务层构造辅助数组。

## Props 与 v-model

- `text?: boolean`（默认 `false`）：文本行骨架模式（自动匹配正文行高并在多行间增加垂直间距）。
- `repeat?: number`（默认 `1`）：重复渲染的骨架块数量（非整数自动向下取整，最小为 `1`）。
- `animated?: boolean`（默认 `true`）：是否启用呼吸脉冲闪烁动画。
- `round?: boolean`（默认 `false`）：是否使用 `999px` 胶囊圆角。
- `circle?: boolean`（默认 `false`）：是否渲染为正圆骨架（仅传 `width` 或 `height` 之一时自动令宽高相等）。
- `sharp?: boolean`（默认 `true`）：直角或微圆角（`false` 时应用 `4px` 圆角，`true` 时应用默认 `3px` 紧凑圆角）。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：预设骨架高度档位。
- `width?: string`（默认 `''`）：自定义 CSS 宽度（如 `'60%'`、`'48px'`）。
- `height?: string`（默认 `''`）：自定义 CSS 高度（如 `'24px'`、`'120px'`）。

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 动画仅调整 `opacity` 属性，在 WebView 与 Skyline 合成线程中零重排开销。
- 未支持的 Naive UI props：`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/skeleton.vue)
