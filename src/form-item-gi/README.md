# NFormItemGi 栅格表单项

对齐 Naive UI `n-form-item-gi`，将 `NGi` 的 24 栅格列宽计算与 `NFormItem` 的三层 `relations` 表单校验上下文合二为一，消除在小程序自定义组件外层手动套 `<NGi><NFormItem>` 带来的双层包装。

## 导入

```ts
import NFormItemGi from 'fuckmp-ui/form-item-gi'
import type { FormItemGiProps } from 'fuckmp-ui/form-item-gi/types'
```

## 说明与视觉动效

- 通过编译器 `fmp-host-style-expr` 在编译期将 `span / cols` 百分比宽度、`offset` 左偏移与 `xGap` 水平槽距直接折叠到宿主 `<n-form-item-gi>` 节点上，在 WebView 与 Skyline Flex 栅格行内精准对齐。
- 完整继承 `NFormItem` 的标签红星、校验反馈 `fadeDown` 入场动效及子控件错误描边广播。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/form-item-gi.vue](../../examples/ui-showcase/src/pages/form-item-gi.vue)。

## Props 与 v-model

- `span?: number`（默认 `1`）：占据栅格列数（`<= 0` 时自动隐藏）。
- `cols?: number`（默认 `24`）：栅格总列数（需与外层 `NGrid.cols` 一致）。
- `offset?: number`（默认 `0`）：左侧偏移列数。
- `xGap?: number`（默认 `0`）：水平列间距（需与外层 `NGrid.xGap` 一致）。
- `suffix?: boolean`（默认 `false`）：是否靠行末右对齐。
- `label?: string`（默认 `''`）：字段标签文本。
- `path?: string`（默认 `''`）：绑定在父级 `NForm.model` 与 `NForm.rules` 上的字段路径。
- `rule?: FormItemRule | FormItemRule[]`：当前字段附加校验规则。
- `required?: boolean`（默认 `false`）：显式必填标记。
- `disabled?: boolean`（默认 `false`）：禁用当前字段控件。
- `feedback?: string`（默认 `''`）：手动覆盖底部反馈文案。
- `validationStatus?: 'success' | 'warning' | 'error'`：手动指定校验状态。
- `showFeedback?: boolean`（默认 `true`）：是否显示反馈文案区。
- `showLabel?: boolean`（默认 `true`）：是否显示标签栏。
- `showRequireMark?: boolean`（默认 `true`）：是否允许显示必填红星。
- `size?: 'small' | 'medium' | 'large'`：当前字段尺寸。
- `labelPlacement?: 'top' | 'left'`：标签摆放位置。
- `labelWidth?: number | string`：左侧标签宽度。
- `labelAlign?: 'left' | 'right'`：标签文字水平对齐方式。

## 事件与插槽

- 事件：无直接对外事件。
- 插槽：`default` 默认插槽（表单输入或选择控件）、`#label`（自定义标签内容）、`#feedback`（自定义反馈说明）。
- 公开实例方法：`validate(trigger?: string)`、`restoreValidation()`。

## 小程序适配与未支持 Web 属性

- 外层 `NGrid` 为零实例 `fmp-mode="inline"` 容器，当 `xGap` 或非 `24` 的 `cols` 改变时，请在 `NFormItemGi` 上同步显式传入 `:x-gap` / `:cols`。
- 未支持的 Naive UI props：`first`、`ignore-path-change`、`require-mark-placement`、`responsive` 断点字符串跨度（如 `"24 m:12"`）、`theme`、`theme-overrides`。
