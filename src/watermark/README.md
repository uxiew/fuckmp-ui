# NWatermark

平铺旋转文字防泄密水印容器组件，采用纯 WXML/WXSS `z-index` 分层架构避免异步 `<canvas>` 离屏绘制延迟，并在不使用 WXSS 非标准 `pointer-events` 的前提下保证内部全部交互控件 100% 正常响应。

## 导入

```ts
import NWatermark from 'fuckmp-ui/watermark'
import type { WatermarkProps } from 'fuckmp-ui/watermark/types'
```

## 说明与视觉动效

- 对齐 Naive UI 默认 `-22deg` 倾斜角与低对比度半透明灰印（`rgba(128, 128, 128, 0.16)`），首帧同步渲染不闪烁。
- 水印层固定在 `z-index: 0`，业务插槽内容置于 `z-index: 1`，在 WebView 与 Skyline 引擎下均不拦截按钮点击或滚动手势。

## Props 与 v-model

- `content?: string`（默认 `''`）：平铺展示的水印文案（为空时不渲染水印层）。
- `fontSize?: number`（默认 `14`）：水印文字字号（单位 `px`）。
- `fontColor?: string`（默认 `'rgba(128, 128, 128, 0.16)'`）：水印文字颜色。
- `rotate?: number`（默认 `-22`）：水印逆时针/顺时针旋转角度（单位 `deg`）。
- `rows?: number`（默认 `4`）：垂直平铺行数（上限 `20` 以严控节点预算）。
- `cols?: number`（默认 `3`）：水平平铺列数（上限 `12`）。
- `xGap?: number`（默认 `24`）：同行水印之间的最小水平间距（单位 `px`）。
- `yGap?: number`（默认 `36`）：相邻水印行之间的最小垂直间距（单位 `px`）。
- `selectable?: boolean`（默认 `false`）：水印文字是否允许长按选中。

## 事件与插槽

- 默认插槽：需要叠加背景水印保护的卡片、列表或整页内容。

## 小程序适配与未支持 Web 属性

- Web 端 Naive UI 使用隐藏 `<canvas>` 导出 `base64` 背景图配合 `pointer-events: none` 顶层遮盖；小程序 Skyline 对离线 `canvas.toDataURL` 与 `pointer-events` 存在限制，本组件采用有界节点矩阵底层铺设实现即时零延迟渲染。
- 未支持的 Naive UI props：`fullscreen`（请直接包裹页面根容器）、`image`、`image-width`、`image-height`、`image-opacity`、`cross`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/watermark.vue)
