# NGradientText 渐变文字

## 导入

```ts
import NGradientText from 'fuckmp-ui/gradient-text'
import type { GradientTextProps, GradientTextType } from 'fuckmp-ui/gradient-text/types'
```

## 说明与视觉动效

`NGradientText` 对齐 Naive UI `n-gradient-text`（默认 `252deg` 渐变），在 WebView 下启用 `-webkit-background-clip: text` 线性渐变，并在 Skyline 引擎下自动识别 `renderer === 'skyline'` 安全回退为高对比语义主色，彻底避免 Skyline 不支持 `background-clip: text` 导致文字变透明不可见的问题。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/gradient-text.vue](../../examples/ui-showcase/src/pages/gradient-text.vue)。

## Props 与 v-model

- `text`：`string`，默认 `''`，展示文本。
- `type`：`'primary' | 'info' | 'success' | 'warning' | 'error'`，默认 `'primary'`。
- `size`：`number | string`，默认 `16`。
- `deg`：`number`，默认 `252`，线性渐变角度。
- `from`：`string`，默认 `''`，自定义起始色。
- `to`：`string`，默认 `''`，自定义终止色。

## 事件与插槽

- 插槽：`default` 默认插槽，可补充内联文本内容。

## 小程序适配与未支持 Web 属性

- 自动按运行渲染引擎切换 WebView 文字裁剪渐变与 Skyline 实色回退。
- 未支持的 Naive UI props：`gradient` 对象简写（已拆分为类型清晰的 `deg`、`from`、`to` 独立属性）与 CSS Houdini 动画变量。
