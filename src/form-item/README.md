# NFormItem

表单字段包裹组件，负责渲染字段标签、必填星号与校验反馈文案，并通过原生 `relations` 向内嵌表单控件自动注入 `disabled`、`size`、`status` 与失焦/变更校验钩子。

## 导入

```ts
import NFormItem from 'fuckmp-ui/form-item'
import type { FormItemContext, FormItemProps } from 'fuckmp-ui/form-item/types'
```

## 说明与视觉动效

- 标签字号、必填红星 `#d03050` 与底部反馈间距对齐 Naive UI `NFormItem`，既可配合 `NForm` 参与整表规则校验，也可单独使用通过 `validationStatus` + `feedback` 展示受控校验提示。
- **反馈文案 `fadeDown` 入场动效**：当字段校验不通过或出现 `feedback` 文本时，底部反馈节点通过 `@keyframes fmp-ui-feedback-in`（`translateY(-4px) -> 0`，`opacity 0 -> 1`，`.2s var(--fmp-ui-bezier-ease-out)`）平滑滑入，同时触发内部输入/选择控件的错误态描边与光晕过渡。

## Props 与 v-model

- `label?: string`（默认 `''`）：字段标签文本。
- `path?: string`（默认 `''`）：绑定在父级 `NForm.model` 与 `NForm.rules` 上的属性键名。
- `rule?: FormItemRule | FormItemRule[]`：当前字段专属附加校验规则（与 `NForm.rules[path]` 合并生效）。
- `required?: boolean`（默认 `false`）：显式标记为必填字段（显示红星并自动补充非空校验规则）。
- `disabled?: boolean`（默认 `false`）：禁用当前字段下的表单控件（或继承 `NForm.disabled`）。
- `feedback?: string`（默认 `''`）：手动指定底部提示或错误文案（优先于规则自动生成的错误消息）。
- `validationStatus?: 'success' | 'warning' | 'error'`：手动指定字段校验视觉状态（覆盖内部规则推导状态并同步给子控件）。
- `showFeedback?: boolean`（默认 `true`）：是否渲染底部校验反馈文案区。
- `showLabel?: boolean`（默认 `true`）：是否显示标签栏。
- `showRequireMark?: boolean`（默认 `true`）：当前字段是否允许显示必填红星。
- `size?: 'small' | 'medium' | 'large'`（默认继承 `NForm` 或 `'medium'`）：当前字段及内部控件尺寸。
- `labelPlacement?: 'top' | 'left'`（默认继承 `NForm` 或 `'top'`）：标签摆放在上方或左侧。
- `labelWidth?: number | string`（默认继承 `NForm` 或 `84`）：左侧标签模式下的标签宽度。
- `labelAlign?: 'left' | 'right'`（默认继承 `NForm` 或 `'left'`）：标签文字水平对齐方式。

## 事件与插槽

- 事件：无直接对外事件（自动接收后代 `NInput`、`NInputNumber`、`NSelect`、`NCascader`、`NDatePicker`、`NTimePicker`、`NSlider`、`NRate`、`NUpload` 的 `notifyBlur` / `notifyChange` 通知）。
- 默认插槽：放置表单输入或选择控件。

## 小程序适配与未支持 Web 属性

- 在挂载与卸载生命周期自动向最近祖先 `NForm` 注册与注销字段实例，支持条件渲染动态字段。
- 未支持的 Naive UI props：`first`、`ignore-path-change`、`require-mark-placement`、`label-style`、`label-props`、`feedback-style`、`feedback-class`、`theme`、`theme-overrides`（暂不提供 `#label` 与 `#feedback` 具名插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/form-item.vue)
