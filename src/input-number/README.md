# NInputNumber

带步进加减按钮与小数浮点误差规整的数字输入框组件，对齐 Naive UI `NInputNumber` 的右侧并排与左右对称两种按钮布局。

## 导入

```ts
import NInputNumber from 'fuckmp-ui/input-number'
import type { InputNumberButtonPlacement, InputNumberProps, InputNumberSize, InputNumberStatus } from 'fuckmp-ui/input-number/types'
```

## 说明与视觉动效

- 支持 `buttonPlacement="right"`（默认右侧并排 `- / +`，对齐桌面与紧凑表单习惯）与 `buttonPlacement="both"`（左右两侧对称 `- / +`，更便于移动端拇指点按），自动根据 `step` 或 `precision` 消除 `0.1 + 0.2` 等二进制浮点误差。
- 获焦时外框在 `.25s var(--fmp-ui-bezier)` 内平滑呈现主色描边与单层外发光环；步进加减按钮具备原生 `hover-class` 按压底色与颜色过渡。

## Props 与 v-model

- `v-model:value`（`number`，默认 `0`）：当前数值双向绑定。
- `min?: number`（默认 `-9007199254740991`）：允许的最小值（触底时减号按钮自动置灰禁用）。
- `max?: number`（默认 `9007199254740991`）：允许的最大值（触顶时加号按钮自动置灰禁用）。
- `step?: number`（默认 `1`）：每次点击加减按钮的步进增量（支持小数如 `0.1`、`0.05`）。
- `precision?: number`（默认 `-1`，即自动按 `step` 小数位推导）：固定保留的小数位数（`0..12`）。
- `size?: 'tiny' | 'small' | 'medium' | 'large'`（默认继承 `NFormItem` 或 `'medium'`）：控件高度规格。
- `status?: 'success' | 'warning' | 'error'`（默认继承 `NFormItem` 校验状态）：状态描边与聚焦光晕。
- `showButton?: boolean`（默认 `true`）：是否显示步进加减按钮。
- `buttonPlacement?: 'right' | 'both'`（默认 `'right'`）：步进按钮摆放在右侧或左右两端。
- `placeholder?: string`（默认 `''`）：输入区占位文案。
- `disabled?: boolean`（默认 `false`）：禁用输入与步进按钮（自动继承 `NFormItem`）。
- `readonly?: boolean`（默认 `false`）：只读模式，禁止编辑与步进。

## 事件与插槽

- 事件 `@change`：点击步进按钮或输入合法数值更新时触发，参数为规整后的 `number`。
- 事件 `@focus`：输入框获得焦点时触发。
- 事件 `@blur`：输入框失去焦点并完成草稿文本上下界钳制规整后触发。
- 插槽 `#prefix`：数值输入区左侧前缀（如货币符号 `¥`）。
- 插槽 `#suffix`：数值输入区右侧后缀（如单位 `件`、`%`）。

## 小程序适配与未支持 Web 属性

- 底层使用微信原生 `<input type="digit">` 唤起带小数点的数字键盘，输入中途允许暂存负号或末尾小数点草稿并在 `blur` 时安全收敛。
- 未支持的 Naive UI props：`clearable`、`bordered`、`keyboard`、`loading`、`parse`、`format`、`validator`、`update-value-on-input`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/input-number.vue)
