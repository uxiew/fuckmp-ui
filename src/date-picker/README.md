# NDatePicker

基于微信原生 `<picker-view v-model>` 与 `<page-container position="bottom" round>` 实现的多列联动日期选择器，支持闰年与大小月天数自动校准及 `NFormItem` 表单联动。

## 导入

```ts
import NDatePicker from 'fuckmp-ui/date-picker'
import type { DatePickerProps, DatePickerSize, DatePickerStatus, DatePickerType } from 'fuckmp-ui/date-picker/types'
```

## 说明与视觉动效

- 触发框尺寸、边框、状态着色与清空按钮对齐 Naive UI；打开底部选择器时触发框平滑点亮主色描边与单层 `2px` 聚焦光晕（`.25s`），右侧下拉箭头同步 `180deg` 翻转。
- 底部面板由原生 `<page-container :duration="240">` 滑出，内部采用原生 `<picker-view>` 滚轮惯性滚动，年或月列变化时日列实时重算 `28 / 29 / 30 / 31` 天。

## Props 与 v-model

- `v-model:value`（`string | null`，默认 `null`）：选中的日期字符串（`'date'` 模式为 `'YYYY-MM-DD'`，`'year-month'` 为 `'YYYY-MM'`，`'year'` 为 `'YYYY'`）。
- `v-model:show`（`boolean`，默认 `false`）：受控控制底部滚轮面板显隐。
- `type?: 'date' | 'year-month' | 'year'`（默认 `'date'`）：日期选择列粒度。
- `minYear?: number`（默认 `2000`）：可选起始年份。
- `maxYear?: number`（默认 `2035`）：可选结束年份。
- `placeholder?: string`（默认 `'请选择日期'`）：空值时的占位提示文字。
- `title?: string`（默认 `''`）：底部弹层标题栏文本（未传时回退为 `placeholder`）。
- `clearable?: boolean`（默认 `false`）：非禁用且已有值时是否显示一键清空按钮。
- `disabled?: boolean`（默认 `false`）：是否禁用（自动继承 `NForm` / `NFormItem` 的禁用态）。
- `size?: 'small' | 'medium' | 'large'`（默认继承 `NFormItem` 或 `'medium'`）：触发框高度档位。
- `status?: 'success' | 'warning' | 'error'`（默认继承 `NFormItem` 校验状态）：校验状态边框与光晕颜色。

## 事件与插槽

- 事件 `@confirm`：点击面板右上角「确定」时触发，参数为格式化后的日期字符串 `string`。
- 事件 `@change`：确认选择或点击清空按钮导致值变化时触发，参数为 `string | null`。
- 事件 `@clear`：点击清空按钮将值置为 `null` 时触发。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 字符串日期格式（`YYYY-MM-DD`）避免了跨时区时间戳在小程序序列化与服务端交互时的偏移问题；面板收起时自动通知 `NFormItem` 触发 `blur` 校验。
- 未支持的 Naive UI props：`daterange` / `datetime` / `datetimerange` / `quarter` / `week` 类型、数字时间戳 `value`、`format`、`value-format`、`shortcuts`、`is-date-disabled`、`actions`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/date-picker.vue)
