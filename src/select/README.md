# NSelect

基于微信原生 `<page-container position="bottom" round>` 实现的单选/多选下拉选择器。

## 导入

```ts
import NSelect from 'fuckmp-ui/select'
import type { SelectOption, SelectProps } from 'fuckmp-ui/select/types'
```

## 属性与模型

- `v-model:value`：当前选中值（单选为 `string | number | null`，多选为 `Array<string | number>`）。
- `v-model:show`：可选受控弹层显隐。
- `options?: SelectOption[]`：选项列表（`{ label, value, disabled? }`）。
- `multiple?: boolean`、`clearable?: boolean`、`disabled?: boolean`、`size?: 'small' | 'medium' | 'large'`、`status?: 'success' | 'warning' | 'error'`。
