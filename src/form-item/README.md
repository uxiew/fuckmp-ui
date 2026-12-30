# NFormItem

表单字段包裹组件，负责渲染字段标签、必填星号与校验反馈文案，支持 `#label` 与 `#feedback` 具名插槽及 `validate` / `restoreValidation` 实例方法，并通过原生 `relations` 向内嵌表单控件自动注入 `disabled`、`size`、`status` 与校验钩子。

## 导入

```ts
import NFormItem from 'fuckmp-ui/form-item'
import type { FormItemContext, FormItemInst, FormItemProps } from 'fuckmp-ui/form-item/types'
```

## 说明与视觉动效

- 标签字号、必填红星 `#d03050` 与底部反馈间距对齐 Naive UI `NFormItem`，支持 `level: 'warning'` 非阻断告警态、类型规则（`email` / `url` / `number` / `array`）及函数式 `validator`。
- **反馈文案 `fadeDown` 入场动效**：当字段产生校验错误、告警或自定义 `#feedback` 时，反馈节点通过 `@keyframes fmp-ui-feedback-in` 平滑滑入。

## Props 与 v-model

- `label?: string`（默认 `''`）：字段标签文本。
- `path?: string`（默认 `''`）：绑定在父级 `NForm.model` 与 `NForm.rules` 上的属性键名。
- `rule?: FormItemRule | FormItemRule[]`：当前字段专属附加校验规则。
- `required?: boolean`（默认 `false`）：显式标记为必填字段。
- `disabled?: boolean`（默认 `false`）：禁用当前字段下的表单控件。
- `feedback?: string`（默认 `''`）：手动指定底部提示或错误文案。
- `validationStatus?: 'success' | 'warning' | 'error'`：手动指定字段校验视觉状态。
- `showFeedback?: boolean`（默认 `true`）：是否渲染底部校验反馈文案区。
- `showLabel?: boolean`（默认 `true`）：是否显示标签栏。
- `showRequireMark?: boolean`（默认 `true`）：当前字段是否允许显示必填红星。
- `size?: 'small' | 'medium' | 'large'`（默认继承 `NForm` 或 `'medium'`）：当前字段及内部控件尺寸。
- `labelPlacement?: 'top' | 'left'`（默认继承 `NForm` 或 `'top'`）：标签位置。
- `labelWidth?: number | string`（默认继承 `NForm` 或 `84`）：左侧标签宽度。
- `labelAlign?: 'left' | 'right'`（默认继承 `NForm` 或 `'left'`）：标签文字水平对齐方式。

## 事件与插槽

- 事件：无直接对外事件。
- 默认插槽：放置表单输入或选择控件。
- 插槽 `#label`：自定义字段标签内容（`label` 为空且提供 `#label` 时自动渲染标签区）。
- 插槽 `#feedback`：自定义底部辅助反馈说明。
- 公开实例方法：`validate(trigger?: string)`、`restoreValidation()`。

## 小程序适配与未支持 Web 属性

- 在挂载与卸载生命周期自动向最近祖先 `NForm` 注册与注销字段实例。
- 未支持的 Naive UI props：`first`、`ignore-path-change`、`require-mark-placement`、`label-style`、`label-props`、`feedback-style`、`feedback-class`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/form-item.vue)
