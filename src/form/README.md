# NForm

表单状态与规则校验总控容器组件，基于静态 `provide` / `inject` 原生三层 `relations` 与 `NFormItem` 及全部表单输入控件深度联动。

## 导入

```ts
import NForm from 'fuckmp-ui/form'
import type {
  FormContext,
  FormInst,
  FormItemRule,
  FormLabelAlign,
  FormLabelPlacement,
  FormProps,
  FormRules,
  FormSize,
  FormValidateResult,
  FormValidationError,
  FormValidationStatus
} from 'fuckmp-ui/form/types'
```

## 说明与视觉动效

- 支持顶部标签（`labelPlacement="top"`）与左侧对齐标签（`labelPlacement="left"`）两种经典 Naive UI 表单排版。
- 当切换 `disabled`、`size` 或执行 `validate()` / `restoreValidation()` 时，通过 `fuckmp` 三层原生 `relations` 同步广播机制无延迟更新所有后代 `NFormItem` 与表单控件（触发子控件的错误红框光晕过渡与 `NFormItem` 错误提示 `fadeDown` 动画）。

## Props 与 v-model

- `model?: Record<string, unknown>`：表单字段数据对象，供各子级 `NFormItem` 按 `path` 读取当前字段值。
- `rules?: FormRules`：按字段 `path` 映射的校验规则表，单条规则支持 `{ required?: boolean, message?: string, min?: number, max?: number, pattern?: string, trigger?: string | string[] }`。
- `disabled?: boolean`（默认 `false`）：整表禁用开关，实时级联下发到所有子表单项与输入控件。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：整表控件与标签默认尺寸。
- `labelPlacement?: 'top' | 'left'`（默认 `'top'`）：标签相对控件的位置。
- `labelWidth?: number | string`（默认 `84`）：`labelPlacement="left"` 时的标签列宽度（数字自动补 `px`）。
- `labelAlign?: 'left' | 'right'`（默认 `'left'`）：标签文本水平对齐方式。
- `showRequireMark?: boolean`（默认 `true`）：是否全局允许显示必填红星标记 `*`。

## 事件与插槽

- 事件：无自定义 DOM `submit` 事件（在小程序中统一通过实例方法 `await formRef.value?.validate()` 执行提交前校验）。
- 默认插槽：放置若干 `NFormItem` 表单项。
- 公开实例方法（通过 `useTemplateRef<FormInst>('formRef')` 调用，底层编译为 `wx://component-export`）：
  - `validate(): Promise<FormValidateResult>`：遍历所有已注册 `NFormItem` 执行校验，返回 `{ valid: boolean, errors: Array<{ path: string; message: string }> }`。
  - `restoreValidation(): void`：一键清空所有字段的校验错误状态与反馈文案。

## 小程序适配与未支持 Web 属性

- 校验引擎不捆绑 `async-validator` 第三方运行时，保持极小包体积；`pattern` 接收正则表达式字符串。
- 未支持的 Naive UI props：`inline`、`require-mark-placement`、`show-feedback`（请在 `NFormItem` 上设置）、`show-label`（请在 `NFormItem` 上设置）、函数式自定义 `validator` / `asyncValidator`、`validate-messages`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/form.vue)
