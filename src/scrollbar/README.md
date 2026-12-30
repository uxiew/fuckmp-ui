# NScrollbar 滚动容器

## 导入

```ts
import NScrollbar from 'fuckmp-ui/scrollbar'
import type { ScrollbarProps, ScrollbarScrollPayload } from 'fuckmp-ui/scrollbar/types'
```

## 说明与视觉动效

`NScrollbar` 对齐 Naive UI `n-scrollbar`，由于 Skyline 引擎不支持普通 `<view>` 的 `overflow: scroll / auto`，组件直接封装微信原生 `<scroll-view>`，支持平滑滚动动画与 `defineExpose({ scrollTo, scrollBy })` 命令式定位。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/scrollbar.vue](../../examples/ui-showcase/src/pages/scrollbar.vue)。

## Props 与 v-model

- `xScrollable`：`boolean`，默认 `false`，为 `true` 时启用横向滚动，否则为纵向滚动。
- `maxHeight`：`string`，默认 `'180px'`，纵向滚动最大高度。
- `scrollWithAnimation`：`boolean`，默认 `true`，调用 `scrollTo` / `scrollBy` 时是否启用原生缓动动画。

## 事件与插槽

- 事件：`scroll`（滚动时触发，单对象载荷 `{ scrollTop, scrollLeft }`）。
- 插槽：`default` 默认插槽，承载可滚动内容。

## 小程序适配与未支持 Web 属性

- 直接走原生 `<scroll-view>` 合成层滚动，Skyline 与 WebView 均具备 60fps 惯性滚动体验。
- 未支持的 Naive UI props：`trigger="hover"`、`xPlacement`、`yPlacement`（移动端系统滚动条由原生引擎托管，不支持桌面悬浮滑块定制）。
