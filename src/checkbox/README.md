# NCheckbox

复选框组件，既可独立通过 `v-model:checked` 绑定布尔或自定义取值，也可放入 `NCheckboxGroup` 内通过原生 `relations` 受组状态与上下界管控。

## 导入

```ts
import NCheckbox from 'fuckmp-ui/checkbox'
import type { CheckboxProps, CheckboxSize, CheckboxValue } from 'fuckmp-ui/checkbox/types'
```

## 说明与视觉动效

- 对齐 Naive UI 默认浅色规格：中号 `16 × 16 px` 方框（小号 `14px`、大号 `18px`）、`2px` 圆角、选中主色 `#18a058`，禁用已勾选态采用高辨识度浅灰勾号 `rgb(194, 194, 194)`。
- **常驻指示器缩放淡入过渡**：内部勾选勾号（`.fmp-ui-checkbox__mark`）与半选横杠（`.fmp-ui-checkbox__dash`）常驻挂载，不再依赖 `v-if` 硬切，切换状态时通过 `scale(0.45) -> scale(1)` + `opacity`（`.2s var(--fmp-ui-bezier)`）及方框按压发光环流畅过渡。

## Props 与 v-model

- `v-model:checked`（`string | number | boolean`，默认 `false`）：独立使用时的勾选绑定值（当与 `checkedValue` 相等时视为选中）。
- `value?: string | number | boolean`：作为 `NCheckboxGroup` 子项时的唯一选项标识值。
- `label?: string`（默认 `''`）：复选框右侧文本（未传时渲染默认插槽）。
- `disabled?: boolean`（默认 `false`）：是否禁用当前项（在组内亦会受组的 `disabled`、`min`、`max` 自动联动禁用）。
- `indeterminate?: boolean`（默认 `false`）：半选态（未完全勾选时展示水平短横杠）。
- `checkedValue?: string | number | boolean`（默认 `true`）：独立模式下勾选态对应的模型值。
- `uncheckedValue?: string | number | boolean`（默认 `false`）：独立模式下未勾选态对应的模型值。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：方框尺寸档位。

## 事件与插槽

- 事件：独立模式下通过 `v-model:checked`（`update:checked`）同步状态；组模式下委托父级 `NCheckboxGroup` 更新 `v-model:value`。
- 默认插槽：未传 `label` 属性时渲染的自定义标签内容。

## 小程序适配与未支持 Web 属性

- 与 `NCheckboxGroup` 的父子通信由 `fuckmp` 编译为微信原生 `Behavior` + `Component.relations`，支持插槽透传与动态增删子项。
- 未支持的 Naive UI props：`default-checked`、`focusable`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/checkbox.vue)
