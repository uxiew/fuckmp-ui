# NImageGroup 图片组

## 导入

```ts
import NImageGroup from 'fuckmp-ui/image-group'
import type { ImageGroupItem, ImageGroupProps } from 'fuckmp-ui/image-group/types'
```

## 说明与视觉动效

`NImageGroup` 对标 Naive UI `n-image-group`，以零 CSS Grid 的 Flex 百分比列宽编排多图九宫格相册，点击任意缩略图带有 `scale(0.98)` 微反馈并自动将整组 `urls` 交由微信原生 `wx.previewImage` 打开全屏双指缩放与左右滑屏画廊。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/image-group.vue](../../examples/ui-showcase/src/pages/image-group.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `ImageGroupItem[]` | `[]` | 结构化图片项（含 `key`、`src`、`caption`） |
| `urls` | `string[]` | `[]` | 简写图片地址列表（未传 `items` 时生效） |
| `columns` | `number` | `3` | 每行缩略图列数（`1 ~ 6`） |
| `gap` | `number` | `8` | 行列间距（`px`） |
| `height` | `number` | `88` | 缩略图高度（`px`） |
| `radius` | `number` | `6` | 缩略图圆角（`px`） |
| `mode` | `string` | `'aspectFill'` | 小程序 `<image>` 裁剪缩放模式 |
| `preview-disabled` (`previewDisabled`) | `boolean` | `false` | 是否禁用点击全屏预览 |

## 事件与插槽

- 事件：`@preview`（点击图片时触发，载荷 `{ index: number; current: string; urls: string[] }`）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 全屏预览直接复用微信客户端原生图片查看器（支持长按保存与双指手势），零 Web DOM 灯箱运行时体积。
- 未支持的 Naive UI props：`show-toolbar`、`show-toolbar-tooltip`、`render-toolbar`。
