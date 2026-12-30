# NCarousel

基于微信小程序原生 `<swiper>` 硬件加速手势容器与 Naive UI 指示器动效封装的轮播组件，确保 `<swiper> > <swiper-item>` 严格直接父子层级以兼容 Skyline 引擎。

## 导入

```ts
import NCarousel from 'fuckmp-ui/carousel'
import type { CarouselProps, CarouselSlide } from 'fuckmp-ui/carousel/types'
```

## 说明与视觉动效

- **原生帧率滑动 + Naive UI 指示器伸缩动效**：底层手势与循环衔接由微信原生 `<swiper>` 在渲染层驱动；自绘指示器支持圆点（`dot`：`8px` 缩放与透明度切换）和线性胶囊（`line`：激活态从 `16px` 以 `0.3s var(--fmp-ui-bezier)` 平滑伸展至 `24px`）两种经典 Naive UI 形态。
- 左右玻璃态导航箭头通过 `hover-class` 提供 `0.92` 按压缩放反馈，并支持通过 `defineExpose({ prev, next, to })` 命令式翻页。

## Props 与 v-model

- `v-model:current-index`（`number`，默认 `0`）：当前激活轮播页的索引（从 `0` 开始）。
- `slides?: CarouselSlide[]`（默认 `[]`）：轮播数据列表（每项支持 `key`、`src`、`title`、`description`、`background`）。
- `autoplay?: boolean`（默认 `false`）：是否自动轮播。
- `interval?: number`（默认 `5000`）：自动轮播间隔时长（单位 `ms`）。
- `duration?: number`（默认 `320`）：单次滑动切换过渡时长（单位 `ms`）。
- `loop?: boolean`（默认 `true`）：是否开启首尾无缝循环滑动。
- `direction?: 'horizontal' | 'vertical'`（默认 `'horizontal'`）：轮播滑动方向。
- `showDots?: boolean`（默认 `true`）：是否显示翻页指示器。
- `dotType?: 'dot' | 'line'`（默认 `'dot'`）：指示器视觉样式。
- `dotPlacement?: 'bottom' | 'top' | 'left' | 'right'`（默认 `'bottom'`）：指示器停靠方位。
- `showArrow?: boolean`（默认 `false`）：是否显示上一页/下一页切换箭头。
- `height?: string`（默认 `'180px'`）：轮播容器高度。
- `borderRadius?: string`（默认 `'8px'`）：轮播容器圆角。
- `touchable?: boolean`（默认 `true`）：是否允许手指滑动切换。

## 事件与插槽

- 事件 `@change`：轮播索引变化时触发，参数为 `currentIndex: number`。
- 事件 `@slide-click`：点击某一轮播项时触发，参数为 `index: number`。
- 默认插槽：当 `slides` 为空时的兜底占位内容。
- 具名插槽 `#arrow`：自定义补充切换箭头区域内容。
- 具名插槽 `#dots`：自定义补充指示器区域内容。

## 小程序适配与未支持 Web 属性

- 微信小程序 Skyline 引擎严格要求 `<swiper>` 的直接子节点必须是 `<swiper-item>`（自定义组件 `<slot>` 包裹会导致排版失效），因此通过结构化 `slides` 属性渲染 `<swiper-item>` 以确保双引擎 100% 稳定。
- 未支持的 Naive UI props：`effect`（如 `'fade' | 'card'` 3D 透视效果）、`slides-per-view`、`space-between`、`centered-slides`、`mousewheel`、`draggable`、`trigger`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/carousel.vue)
