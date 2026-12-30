# NQrCode 二维码

## 导入

```ts
import NQrCode from 'fuckmp-ui/qr-code'
import type { QrCodeProps, QrErrorCorrectionLevel } from 'fuckmp-ui/qr-code/types'
```

## 说明与视觉动效

`NQrCode` 对标 Naive UI `n-qr-code`，内置零外部依赖的标准 ISO/IEC 18004 Byte 模式（Version 1–6，`GF(256)` Reed-Solomon 纠错码）编码器，并将深色模块游程压缩为单一 `<path>` 矢量 SVG Data URI 交由单个 `<image>` 节点锐利渲染（`shape-rendering="crispEdges"`）：既彻底消除了小程序 `<canvas type="2d">` 异步 `SelectorQuery` 初始化竞态与层级穿透痛点，又避免了数百个 `<view>` 像素块撑爆页面节点预算。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/qr-code.vue](../../examples/ui-showcase/src/pages/qr-code.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | `''` | 待编码文本或链接（UTF-8 最长 134 字节） |
| `size` | `number` | `132` | 二维码容器总宽高（`px`） |
| `color` | `string` | `'#111827'` | 前景深色模块颜色 |
| `background-color` (`backgroundColor`) | `string` | `'#ffffff'` | 背景色 |
| `padding` | `number` | `10` | 四周静区留白（`px`） |
| `error-correction-level` (`errorCorrectionLevel`) | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` | 纠错等级（叠加中心 Logo 时建议设为 `'H'`） |
| `icon-src` (`iconSrc`) | `string` | `''` | 中心覆盖 Logo 图片地址 |
| `icon-size` (`iconSize`) | `number` | `30` | 中心 Logo 边长（`px`） |
| `icon-background-color` (`iconBackgroundColor`) | `string` | `'#ffffff'` | 中心 Logo 衬底色 |
| `icon-border-radius` (`iconBorderRadius`) | `number` | `6` | 中心 Logo 圆角（`px`） |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 单 `<image>` 矢量渲染支持高清 Retina 屏任意缩放不糊边，且可在 `<page-container>` 弹层或 `<scroll-view>` 内自由滚动无原生组件穿透。
- 未支持的 Naive UI props：`type`（Web `'canvas' | 'svg'` 切换，已统一为最高兼容性的单 `<image>` 矢量 SVG 通道）。
