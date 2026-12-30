# NIcon 图标

## 导入

```ts
import NIcon from 'fuckmp-ui/icon'
import type { IconDepth, IconProps } from 'fuckmp-ui/icon/types'
```

## 说明与视觉动效

`NIcon` 对齐 Naive UI `n-icon`，内置常用轻量几何字符图标并支持图片或内联 Data URI SVG（`src`）、5 档色阶深度（`depth`）、静态旋转角度（`rotate`）与 `spin` 匀速旋转动画（`animation-fill-mode: both`）。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/icon.vue](../../examples/ui-showcase/src/pages/icon.vue)。

## Props 与 v-model

- `name`：`string`，默认 `''`，内置语义名（如 `'check'`、`'close'`、`'add'`、`'search'`、`'star'`、`'info'`、`'warning'`、`'refresh'`、`'settings'`）或直接传入字符。
- `src`：`string`，默认 `''`，本地图片或 SVG Data URI 地址。
- `size`：`number | string`，默认 `20`。
- `color`：`string`，默认 `''`。
- `depth`：`1 | 2 | 3 | 4 | 5`，默认 `1`，透明度层级。
- `rotate`：`number`，默认 `0`，旋转度数。
- `spin`：`boolean`，默认 `false`，是否开启 `360deg` 持续旋转。

## 事件与插槽

- 插槽：`default` 默认插槽，可放入自定义字符或 iconfont `<text>`。

## 小程序适配与未支持 Web 属性

- 小程序不支持内联 `<svg>` DOM 标签，矢量图标可通过 `src` 传入 Data URI 或使用 `name` / iconfont 字体。
- 未支持的 Naive UI props：`component`（小程序无动态 VNode 组件传入，改用 `name`、`src` 或默认插槽）。
