# NSlider

封装微信原生 `<slider>` 的滑动数值输入组件，兼具原生手势跟手性能、Naive UI 主色视觉、拖拽态高亮数值徽标以及 `NFormItem` 表单联动。

## 导入

```ts
import NSlider from 'fuckmp-ui/slider'
import type { SliderProps } from 'fuckmp-ui/slider/types'
```

## 说明与视觉动效

- 默认激活轨道色采用 Naive UI 主色 `#18a058`，底轨色为 `#e0e0e6`，滑块直径 `18px`。
- 开启 `showTooltip` 时右侧常驻实时数值胶囊；手指按住拖动期间（`changing`），数值胶囊通过 `.18s var(--fmp-ui-bezier)` 平滑切换为实心主色背景并轻微放大（`scale(1.06)`），松手落点后平滑恢复常规浅灰胶囊。

## Props 与 v-model

- `v-model:value`（`number`，默认 `0`）：当前滑块数值（拖动中实时同步并在 `[min, max]` 内安全钳制）。
- `min?: number`（默认 `0`）：滑动区间最小值。
- `max?: number`（默认 `100`）：滑动区间最大值。
- `step?: number`（默认 `1`）：滑动步长。
- `disabled?: boolean`（默认 `false`）：禁用滑动（自动继承 `NForm` / `NFormItem` 禁用态）。
- `showTooltip?: boolean`（默认 `false`）：是否在轨道右侧展示实时数值胶囊徽标。
- `activeColor?: string`（默认 `'#18a058'`）：已滑过左侧轨道颜色。
- `backgroundColor?: string`（默认 `'#e0e0e6'`）：未滑过右侧背景轨道颜色。
- `blockSize?: number`（默认 `18`）：圆形滑块直径像素值（微信原生支持 `12..28`）。

## 事件与插槽

- 事件 `@change`：手指松开完成一次滑动落点时触发，参数为钳制后的数值 `number`（同时通知外层 `NFormItem` 执行 `change` 校验）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 直接复用微信原生 `<slider>` 手势识别，避免在普通 JS 线程监听高频 `touchmove` 造成跨线程阻塞。
- 未支持的 Naive UI props：`range` 双滑块区间选择、`vertical`、`reverse`、`marks` 刻度标记、`format-tooltip`、`placement`、`keyboard`、`theme`、`theme-overrides`（不提供 `#thumb` 插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/slider.vue)
