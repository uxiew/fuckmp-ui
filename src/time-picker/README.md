# NTimePicker

基于微信原生 `<picker-view v-model>` 与 `<page-container position="bottom" round>` 实现的时/分/秒多列滚轮时间选择器，支持自定义各列步长与 `NFormItem` 表单联动。

## 导入

```ts
import NTimePicker from 'fuckmp-ui/time-picker'
import type { TimePickerProps, TimePickerSize, TimePickerStatus } from 'fuckmp-ui/time-picker/types'
```

## 说明与视觉动效

- 触发框视觉与 `NDatePicker` / `NSelect` 保持完全一致；唤起底部时间滚轮面板时，触发框在 `.25s var(--fmp-ui-bezier)` 内平滑呈现主色边框与单层聚焦光晕，右侧箭头同步 `180deg` 旋转。
- 底部面板通过原生 `<page-container :duration="240">` 滑出，时、分、秒滚轮列由原生 `<picker-view>` 承载流畅惯性滚动。

## Props 与 v-model

- `v-model:value`（`string | null`，默认 `null`）：当前选中的时间字符串（默认 `'HH:mm'`，开启 `showSeconds` 时为 `'HH:mm:ss'`）。
- `v-model:show`（`boolean`，默认 `false`）：受控控制底部时间面板显隐。
- `showSeconds?: boolean`（默认 `false`）：是否展示第三列秒钟选择。
- `hourStep?: number`（默认 `1`）：小时列递增步长（如 `2` 生成 `00, 02, ..., 22`）。
- `minuteStep?: number`（默认 `1`）：分钟列递增步长（如 `15` 生成 `00, 15, 30, 45`）。
- `secondStep?: number`（默认 `1`）：秒钟列递增步长。
- `placeholder?: string`（默认 `'请选择时间'`）：未选择时间时的占位提示文字。
- `title?: string`（默认 `''`）：底部面板顶部标题（未传时回退为 `placeholder`）。
- `clearable?: boolean`（默认 `false`）：非禁用且已有值时是否显示一键清空按钮。
- `disabled?: boolean`（默认 `false`）：是否禁用（自动继承 `NForm` / `NFormItem` 禁用态）。
- `size?: 'small' | 'medium' | 'large'`（默认继承 `NFormItem` 或 `'medium'`）：触发框高度档位。
- `status?: 'success' | 'warning' | 'error'`（默认继承 `NFormItem` 校验状态）：状态边框与光晕着色。

## 事件与插槽

- 事件 `@confirm`：点击面板右上角「确定」按钮完成选择时触发，参数为格式化时间字符串 `string`。
- 事件 `@change`：确认选择或清空导致时间变更时触发，参数为 `string | null`。
- 事件 `@clear`：点击清空按钮将值重置为 `null` 时触发。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 直接绑定标准零填充 `HH:mm` / `HH:mm:ss` 字符串，省去时间戳转换成本；面板关闭时自动通知 `NFormItem` 执行 `blur` 校验。
- 未支持的 Naive UI props：数字时间戳 `value`、`use-12-hours`、`format`、`hours` / `minutes` / `seconds` 白名单数组（请使用 `hourStep / minuteStep / secondStep`）、`is-hour-disabled` 等禁用谓词函数、`actions`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/time-picker.vue)
