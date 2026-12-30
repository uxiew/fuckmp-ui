# NRadio

单选框组件，既可独立通过 `v-model:checked` 使用，也可置于 `NRadioGroup` 内通过原生 `relations` 进行互斥选择。

## 导入

```ts
import NRadio from 'fuckmp-ui/radio'
import type { RadioProps, RadioSize, RadioValue } from 'fuckmp-ui/radio/types'
```

## 说明与视觉动效

- 对齐 Naive UI 浅色单选规格：中号 `16 × 16 px` 圆形外框（小号 `14px`、大号 `18px`），选中态呈现 `#18a058` 描边与中心实心圆点。
- **常驻中心圆点缩放过渡**：中心圆点（`.fmp-ui-radio__dot`）保持常驻挂载，选中与取消选中时通过 `transform: scale(0.35) <-> scale(1)` + `opacity`（`.2s var(--fmp-ui-bezier)`）弹性缩放，触控按压时外圈同步浮现浅绿单层光晕。

## Props 与 v-model

- `v-model:checked`（`boolean`，默认 `false`）：独立使用时的选中布尔绑定（组模式下由 `NRadioGroup` 的 `v-model:value` 接管）。
- `value?: string | number | boolean`：在 `NRadioGroup` 中对应的选项唯一值。
- `label?: string`（默认 `''`）：单选框右侧标签文本（未传时渲染默认插槽）。
- `disabled?: boolean`（默认 `false`）：是否禁用当前项（亦自动继承 `NRadioGroup` 的 `disabled`）。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：单选圆环与圆点尺寸规格。

## 事件与插槽

- 事件：独立使用点击未选中项时触发 `update:checked`（`true`）；组模式下委托父级 `NRadioGroup` 触发 `update:value`。
- 默认插槽：未传 `label` 属性时渲染的自定义文本或节点。

## 小程序适配与未支持 Web 属性

- 与 `NRadioGroup` 通过微信原生 `relations` 关联，无需注入 HTML `<input type="radio" name="...">`。
- 未支持的 Naive UI props：`default-checked`、`name`、`focusable`、`theme`、`theme-overrides`（不提供 `NRadioButton`，分段胶囊单选可使用 `<NTabs type="segment">`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/radio.vue)
