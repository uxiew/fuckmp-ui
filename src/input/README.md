# NInput

单行文本、密码与多行文本域输入组件，默认占满父容器宽度，聚焦光晕、清除守卫与表单状态继承全面对齐 Naive UI `NInput`。

## 导入

```ts
import NInput from 'fuckmp-ui/input'
import type { InputProps, InputSize, InputStatus, InputType } from 'fuckmp-ui/input/types'
```

## 说明与视觉动效

- 对齐 Naive UI 浅色输入框：中号高度 `34px`（`tiny 22px / small 28px / large 40px`）、圆角 `3px`、默认描边 `rgb(224, 224, 230)`、占位符 `rgb(194, 194, 194)`。
- **聚焦描边与单层光晕过渡**：获焦时边框在 `.25s var(--fmp-ui-bezier)` 内平滑过渡至主色 `#18a058` 并浮现 Skyline 安全的单层外发光环 `0 0 0 2px rgba(24, 160, 88, 0.2)`（`warning` / `error` 状态下切换为对应语义光晕）。
- **无闪烁一键清除**：开启 `clearable` 后，仅在聚焦、非空且可编辑时浮现清除按钮；通过 `touchstart` / `touchend` 竞态保护避免手指按下清除键时输入框先失焦导致按钮消失，清空后自动重获焦点。

## Props 与 v-model

- `v-model:value`（`string`，默认 `''`）：输入文本双向绑定值。
- `type?: 'text' | 'password' | 'textarea'`（默认 `'text'`）：输入模式（`'textarea'` 自动切换为微信原生 `<textarea>`）。
- `size?: 'tiny' | 'small' | 'medium' | 'large'`（默认继承 `NFormItem` 或 `'medium'`）：输入框尺寸档位。
- `status?: 'success' | 'warning' | 'error'`（默认继承 `NFormItem` 校验状态）：状态描边与聚焦光晕色。
- `placeholder?: string`（默认 `''`）：占位提示文本。
- `disabled?: boolean`（默认 `false`）：禁用态（亦自动继承 `NForm` / `NFormItem` 禁用态）。
- `readonly?: boolean`（默认 `false`）：只读态（通过禁用底层原生编辑同时保持正常可读字色实现）。
- `clearable?: boolean`（默认 `false`）：是否启用聚焦态一键清除按钮。
- `round?: boolean`（默认 `false`）：是否使用胶囊圆角（对单行输入框生效）。
- `maxlength?: number`（默认 `140`，与微信小程序原生一致）：最大输入字符数。
- `showCount?: boolean`（默认 `false`）：是否展示实时字数统计（如 `5 / 140`）。

## 事件与插槽

- 事件 `@clear`：点击清除按钮清空内容时触发。
- 插槽 `#prefix`：输入框左侧前缀图标或短文本插槽（单行模式生效）。
- 插槽 `#suffix`：输入框右侧后缀图标或单位插槽（单行模式生效）。

## 小程序适配与未支持 Web 属性

- 微信小程序原生 `<input>` 默认 `maxlength` 为 `140`，如需输入更长文本请显式传入更大的 `maxlength`（或 `-1` 不限长度）。
- 未支持的 Naive UI props：`minlength`、`autosize`、`show-password-on`、`loading`、`pair`、`separator`、`allow-input`、`default-value`、`input-props`、`passively-activated`、`count-graphemes`、`bordered`、`theme`、`theme-overrides`（暂不提供 `NInputGroup`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/input.vue)
