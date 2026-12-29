# NFormItem

表单字段包裹项组件，既可配合 `NForm` 参与整表规则校验，也可独立包裹 `NInput`、`NInputNumber`、`NSelect`、`NSlider`、`NRate` 提供标签、必填标记与状态反馈。

## 导入

```ts
import NFormItem from 'fuckmp-ui/form-item'
import type { FormItemProps } from 'fuckmp-ui/form-item/types'
```

## 属性

- `label?: string`：字段标签文本。
- `path?: string`：对应 `NForm.model` 的字段名。
- `rule?: FormItemRule | FormItemRule[]`：单项附加校验规则。
- `required?: boolean`：是否显示必填星号并启用非空校验。
- `validationStatus?: 'success' | 'warning' | 'error'`、`feedback?: string`：显式覆盖校验状态与提示文本。
