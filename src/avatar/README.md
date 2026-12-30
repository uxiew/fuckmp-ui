# NAvatar

用于展示用户头像图片或首字母缩写的容器组件，尺寸体系对齐 Naive UI `NAvatar`。

## 导入

```ts
import NAvatar from 'fuckmp-ui/avatar'
import type { AvatarProps, AvatarSize } from 'fuckmp-ui/avatar/types'
```

## 说明与视觉动效

- 中号默认 `34 × 34 px`（与中号按钮/输入框同高），小号 `28px`、大号 `40px`，支持传入任意数值像素与 `round` 圆形裁剪。
- 传入 `src` 时使用微信原生 `<image mode="aspectFill">` 居中裁剪渲染；未传 `src` 时在灰底色块中居中渲染默认插槽文字。

## Props 与 v-model

- `src?: string`（默认 `''`）：头像图片地址。
- `size?: 'small' | 'medium' | 'large' | number`（默认 `'medium'`）：头像预设尺寸或自定义像素边长。
- `round?: boolean`（默认 `false`）：是否渲染为圆形头像（默认 `3px` 圆角方块）。
- `color?: string`（默认 `''`）：文字头像模式下的自定义背景色。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：未提供 `src` 时展示的文字或自定义子节点。

## 小程序适配与未支持 Web 属性

- 采用纯块级与 Flex 居中布局，避免 Skyline 下行内基线偏移。
- 未支持的 Naive UI props：`bordered`、`fallback-src`、`object-fit`、`lazy`、`intersection-observer-options`、`img-props`、`render-placeholder`、`render-fallback`、`theme`、`theme-overrides`（暂不提供 `NAvatarGroup`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/avatar.vue)
