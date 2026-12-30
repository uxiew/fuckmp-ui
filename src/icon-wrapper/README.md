# NIconWrapper 图标底框

## 导入

```ts
import NIconWrapper from 'fuckmp-ui/icon-wrapper'
import type { IconWrapperProps } from 'fuckmp-ui/icon-wrapper/types'
```

## 说明与视觉动效

`NIconWrapper` 对齐 Naive UI `n-icon-wrapper`，为图标提供带平滑色彩过渡（`0.25s` 贝塞尔缓动）的圆角或圆形背景容器。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/icon-wrapper.vue](../../examples/ui-showcase/src/pages/icon-wrapper.vue)。

## Props 与 v-model

- `size`：`number`，默认 `28`（像素）。
- `borderRadius`：`number`，默认 `6`（像素，设为 `size / 2` 即为正圆）。
- `color`：`string`，默认 `'#18a058'`，背景颜色。
- `iconColor`：`string`，默认 `'#ffffff'`，内部文本或图标继承色。

## 事件与插槽

- 插槽：`default` 默认插槽，承载 `NIcon` 或自定义文本字符。

## 小程序适配与未支持 Web 属性

- 采用 `display: flex` 居中容器与显式色值，兼容 WebView 与 Skyline 双引擎。
- 未支持的 Naive UI props：`themeOverrides`（请使用 `color`、`iconColor` 或外层 `NConfigProvider`）。
