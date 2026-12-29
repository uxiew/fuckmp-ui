# NDatePicker

基于微信原生 `<picker-view v-model>` 与 `<page-container position="bottom" round>` 的多列日期选择器。

## 导入

```ts
import NDatePicker from 'fuckmp-ui/date-picker'
import type { DatePickerProps, DatePickerType } from 'fuckmp-ui/date-picker/types'
```

## 属性与模型

- `v-model:value`：当前日期字符串（`'YYYY-MM-DD'`、`'YYYY-MM'` 或 `'YYYY'`，未选为 `null`）。
- `v-model:show`：受控底部面板显隐。
- `type?: 'date' | 'year-month' | 'year'`：列粒度，默认 `'date'`。
- `minYear?: number`、`maxYear?: number`：年份区间（默认 `2000..2035`）。
- `clearable?: boolean`、`disabled?: boolean`、`size?: 'small' | 'medium' | 'large'`、`status?: 'success' | 'warning' | 'error'`。
