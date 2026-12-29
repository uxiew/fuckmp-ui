# NForm

面向微信小程序原生的表单容器组件，基于 `provide` / `inject` 原生 `relations` 与 `NFormItem` 及表单控件实现三层状态与校验联动。

## 导入

```ts
import NForm from 'fuckmp-ui/form'
import type { FormInst, FormProps, FormRules } from 'fuckmp-ui/form/types'
```

## 属性与公开方法

- `model?: Record<string, unknown>`：表单数据对象。
- `rules?: FormRules`：按字段 `path` 声明校验规则（`required`、`min`、`max`、`pattern`、`message`）。
- `disabled?: boolean`：整表禁用并向下级联传递。
- `size?: 'small' | 'medium' | 'large'`：统一尺寸。
- `labelPlacement?: 'top' | 'left'`、`labelWidth?: number | string`、`labelAlign?: 'left' | 'right'`、`showRequireMark?: boolean`。
- `defineExpose` 方法：`validate(): Promise<FormValidateResult>`、`restoreValidation(): void`。
