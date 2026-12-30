# NSpin

局部区块或独立图标加载指示器组件，既可包裹任意内容叠加半透明加载遮罩，也可不传插槽单独渲染旋转圆环。

## 导入

```ts
import NSpin from 'fuckmp-ui/spin'
import type { SpinProps, SpinSize } from 'fuckmp-ui/spin/types'
```

## 说明与视觉动效

- 旋转环与描述文本统一采用 Naive UI 主色 `#18a058`，提供 `small`（`20px`）、`medium`（`28px`）、`large`（`36px`）三档规格。
- **Skyline 安全双圆裁剪旋转环与平滑遮罩过渡**：圆环采用左右双半区 `overflow: hidden` 裁剪均匀四边色圆形并驱动 `@keyframes fmp-ui-spin` 匀速旋转（彻底消除 Skyline 下 `border-right-color: transparent` 退化为方框的问题）；开启 `show` 时被包裹内容在 `.22s var(--fmp-ui-bezier)` 内平滑衰减不透明度，遮罩层同步执行 `@keyframes fmp-ui-spin-fade` 淡入。

## Props 与 v-model

- `show?: boolean`（默认 `true`）：是否处于加载中状态（包裹内容模式下为 `false` 时正常展示原内容）。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：旋转圆环直径档位。
- `description?: string`（默认 `''`）：旋转环下方展示的加载提示文案。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：需要被加载态遮罩包裹的目标内容区（不传默认插槽时退化为独立行内旋转指示器）。

## 小程序适配与未支持 Web 属性

- 遮罩覆盖层采用显式 `top/right/bottom/left: 0` 绝对定位，兼容 WebView 与 Skyline 双引擎。
- 未支持的 Naive UI props：`delay`、`stroke`、`stroke-width`、`rotate`、`content-class`、`content-style`、`theme`、`theme-overrides`（不提供 `#icon` 与 `#description` 具名插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/spin.vue)
