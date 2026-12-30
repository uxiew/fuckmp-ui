# NForm

表单状态与规则校验总控容器组件，基于静态 `provide` / `inject` 原生三层 `relations` 与 `NFormItem`、`NFormItemGi` 及全部表单输入控件深度联动。

## 导入

```ts
import NForm from 'fuckmp-ui/form'
import type {
  FormContext,
  FormFieldCheckOutcome,
  FormInst,
  FormItemRule,
  FormLabelAlign,
  FormLabelPlacement,
  FormProps,
  FormRuleLevel,
  FormRules,
  FormRuleType,
  FormSize,
  FormValidateResult,
  FormValidationError,
  FormValidationStatus
} from 'fuckmp-ui/form/types'
```

## 说明与视觉动效

- 支持顶部标签（`labelPlacement="top"`）与左侧对齐标签（`labelPlacement="left"`）两种经典 Naive UI 表单排版，并可内嵌 `NGrid` + `NFormItemGi` 实现多列响应式表单。
- 校验规则全面对齐 Naive UI `FormItemRule`：内置 `required`、`type`（`'string' | 'number' | 'boolean' | 'array' | 'object' | 'email' | 'url'`）、`len`、`min`、`max`、`whitespace`、`pattern`、`level: 'error' | 'warning'`（告警级提示不阻断提交）以及同步函数式 `validator(rule, value)`。

## Props 与 v-model

- `model?: Record<string, unknown>`：表单字段数据对象，供各子级 `NFormItem` / `NFormItemGi` 按 `path` 读取当前字段值。
- `rules?: FormRules`：按字段 `path` 映射的校验规则表。
- `disabled?: boolean`（默认 `false`）：整表禁用开关，实时级联下发到所有子表单项与输入控件。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：整表控件与标签默认尺寸。
- `labelPlacement?: 'top' | 'left'`（默认 `'top'`）：标签相对控件的位置。
- `labelWidth?: number | string`（默认 `84`）：`labelPlacement="left"` 时的标签列宽度。
- `labelAlign?: 'left' | 'right'`（默认 `'left'`）：标签文本水平对齐方式。
- `showRequireMark?: boolean`（默认 `true`）：是否全局允许显示必填红星标记 `*`。

## 事件与插槽

- 事件：无自定义 DOM `submit` 事件（统一通过 `await formRef.value?.validate()` 执行校验）。
- 默认插槽：放置 `NFormItem` 或 `NGrid` + `NFormItemGi` 表单项。
- 公开实例方法：`validate(): Promise<FormValidateResult>`（返回 `{ valid, errors, warnings }`）、`restoreValidation(): void`。

## 小程序适配与未支持 Web 属性

- 校验引擎不捆绑重型 `async-validator` 第三方库，零额外包体积开销。
- 未支持的 Naive UI props：`inline`、`require-mark-placement`、`show-feedback`（请在 `NFormItem` 上设置）、`show-label`（请在 `NFormItem` 上设置）、`asyncValidator`、`validate-messages`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/form.vue)
