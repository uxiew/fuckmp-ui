# NImage

增强型图片展示组件，将 Naive UI 的 `objectFit` 裁剪语义自动映射为微信小程序原生 `<image mode>`，并提供渐显加载过渡、失败自动回退与一键原生全屏预览。

## 导入

```ts
import NImage from 'fuckmp-ui/image'
import type { ImageProps, ImageObjectFit } from 'fuckmp-ui/image/types'
```

## 说明与视觉动效

- **平滑渐显（Fade-in）**：图片解码完成触发 `@load` 后，图片层从 `opacity: 0` 以 `0.28s var(--fmp-ui-bezier)` 柔和渐显至 `1`，彻底消除生硬闪现。
- **自动回退与原生预览**：主图加载异常且配置了 `fallbackSrc` 时自动无缝重试备用地址；点击图片默认调用 `wx.previewImage` 唤起微信原生手势缩放全屏预览器。

## Props 与 v-model

- `src?: string`（默认 `''`）：图片资源地址（支持网络 URL、包内路径或 Data URI）。
- `fallbackSrc?: string`（默认 `''`）：主图加载失败时的备用兜底图片地址。
- `previewSrc?: string`（默认 `''`）：点击全屏预览时的高清大图地址（未传时复用当前有效地址）。
- `previewDisabled?: boolean`（默认 `false`）：是否禁用点击唤起 `wx.previewImage` 全屏预览。
- `objectFit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'`（默认 `'cover'`）：自动映射为小程序 `scaleToFill / aspectFit / aspectFill / center`。
- `width?: string | number`（默认 `'120px'`）：图片容器宽度（纯数字自动补 `px`）。
- `height?: string | number`（默认 `'90px'`）：图片容器高度（纯数字自动补 `px`）。
- `round?: boolean`（默认 `false`）：是否裁剪为圆形/胶囊圆角。
- `radius?: string`（默认 `'4px'`）：非 `round` 模式下的圆角尺寸。
- `lazy?: boolean`（默认 `false`）：是否开启小程序 `<image lazy-load>` 懒加载。
- `alt?: string`（默认 `''`）：加载占位与错误态的提示文案。

## 事件与插槽

- 事件 `@load`：图片成功加载完成时触发，参数为原生 `detail`。
- 事件 `@error`：主图与 `fallbackSrc` 均加载失败时触发，参数为原生 `detail`。
- 事件 `@click`：点击图片容器时触发。
- 具名插槽 `#placeholder`：图片加载完成前的补充占位节点。
- 具名插槽 `#error`：图片加载失败时的补充错误态节点。

## 小程序适配与未支持 Web 属性

- 全屏预览直接委托微信原生 `wx.previewImage`（自带双指缩放、长按保存与左右滑动），比 Web 端 DOM 灯箱性能更佳。
- 未支持的 Naive UI props：`img-props`、`intersection-observer-options`、`show-toolbar`、`show-toolbar-tooltip`、`render-toolbar`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/image.vue)
