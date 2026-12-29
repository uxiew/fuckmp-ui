# NTimePicker

基于微信原生 `<picker-view v-model>` 与 `<page-container position="bottom" round>` 的多列时间选择器。

## 导入

```ts
import NTimePicker from 'fuckmp-ui/time-picker'
import type { TimePickerProps } from 'fuckmp-ui/time-picker/types'
```

## 属性与模型

- `v-model:value`：当前时间字符串（`'HH:mm'` 或 `'HH:mm:ss'`，未选为 `null`）。
- `v-model:show`：受控底部面板显隐。
- `showSeconds?: boolean`：是否显示秒列，默认 `false`。
- `hourStep?: number`、`minuteStep?: number`、`secondStep?: number`：各列步长，默认 `1`。
- `clearable?: boolean`、`disabled?: boolean`、`size?: 'small' | 'medium' | 'large'`、`status?: 'success' | 'warning' | 'error'`。
