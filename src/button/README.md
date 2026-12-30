# NButton

对齐 Naive UI 色彩层次、尺寸体系与波纹反馈的高性能小程序原生按钮组件。

## 导入

```ts
import NButton from 'fuckmp-ui/button'
import type { ButtonIconPlacement, ButtonProps, ButtonSize, ButtonType } from 'fuckmp-ui/button/types'
```

## 说明与视觉动效

- 对齐 Naive UI 默认浅色规范：中号高度 `34px`、默认圆角 `3px`、主色 `#18a058`，完整覆盖实心、次要浅底（`secondary`）、四级无框（`quaternary`）、幽灵描边（`ghost`）、虚线框（`dashed`）、纯文本（`text`）与加粗（`strong`）层次。
- **零 `setData` 波纹与按压过渡**：按钮色彩、背景、描边与透明度具备 `.25s var(--fmp-ui-bezier)` 平滑过渡；点击时纯粹依靠微信原生视图线程 `hover-class` 触发按压态与外圈波纹扩散淡出动画（`@keyframes fmp-ui-button-wave`），全程零跨线程 `setData`。
- **Skyline 安全加载环**：`loading` 旋转环采用双半圆裁剪均匀边框并通过显式 `--fmp-ui-btn-spinner-color` 令牌着色，彻底规避 Skyline 下 `currentColor` 黑边回退与非均匀边框圆角方形退化。

## Props 与 v-model

- `type?: 'default' | 'tertiary' | 'primary' | 'info' | 'success' | 'warning' | 'error'`（默认 `'default'`）：按钮语义色类型。
- `size?: 'tiny' | 'small' | 'medium' | 'large'`（默认 `'medium'`）：按钮高度与字号档位（`22 / 28 / 34 / 40 px`）。
- `secondary?: boolean`（默认 `false`）：次要浅色半透明填充按钮。
- `quaternary?: boolean`（默认 `false`）：无边框四级轻量按钮（按压时浮现浅底色）。
- `strong?: boolean`（默认 `false`）：文字字重加粗。
- `bordered?: boolean`（默认 `true`）：是否渲染按钮描边。
- `dashed?: boolean`（默认 `false`）：虚线描边按钮。
- `ghost?: boolean`（默认 `false`）：透明背景幽灵描边按钮。
- `text?: boolean`（默认 `false`）：无内边距纯文本链接形态按钮。
- `round?: boolean`（默认 `false`）：胶囊圆角形态。
- `circle?: boolean`（默认 `false`）：正圆图标按钮形态。
- `color?: string`（默认 `''`）：自定义按钮品牌色（自动适配实心、幽灵、虚线、次要与波纹颜色）。
- `textColor?: string`（默认 `''`）：自定义文字与加载指示器颜色。
- `iconPlacement?: 'left' | 'right'`（默认 `'left'`）：图标相对文字的排列方向。
- `block?: boolean`（默认 `false`）：块级占满父容器宽度（通过 `fmp-host-style-expr` 编译期同步撑开自定义组件宿主节点）。
- `disabled?: boolean`（默认 `false`）：禁用态，阻断 `click` 事件并降低不透明度。
- `loading?: boolean`（默认 `false`）：加载中状态，显示旋转圆环并阻断重复点击。

## 事件与插槽

- 事件 `@click`：非 `disabled` 且非 `loading` 时点击触发，透传原生 `tap` 事件对象。
- 默认插槽：按钮主文本内容。
- 插槽 `#icon`：按钮图标节点（`loading` 为 `false` 时展示，受 `iconPlacement` 控制左右位置）。

## 小程序适配与未支持 Web 属性

- 内部封装微信原生 `<button>` 并重置默认伪元素边框，保留良好无障碍焦点语义。
- 未支持的 Naive UI props：`tertiary` 独立布尔 prop（请使用 `type="tertiary"`）、`tag`、`attr-type`、`focusable`、`keyboard`、`render-icon`、`spin-props`、`native-focus-behavior`、`theme`、`theme-overrides`（暂不提供 `NButtonGroup` 与微信开放能力透传属性）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/button.vue)
