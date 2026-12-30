# NAutoComplete 自动填充

## 导入

```ts
import NAutoComplete from 'fuckmp-ui/auto-complete'
import type {
  AutoCompleteOption,
  AutoCompleteOptionObject,
  AutoCompleteProps,
  AutoCompleteSize,
  AutoCompleteStatus
} from 'fuckmp-ui/auto-complete/types'
```

## 说明与视觉动效

`NAutoComplete` 对标 Naive UI `n-auto-complete`，用于邮箱后缀、搜索关键词与历史记录联想输入。下拉建议框采用 `0.18s` `fadeInScaleUp` 入场与 `0.15s` 双阶段退场，同时内置 Skyline 兼容的全屏透明外部点击关闭遮罩。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/auto-complete.vue](../../examples/ui-showcase/src/pages/auto-complete.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string` | `''` | 当前输入文本 |
| `options` | `Array<string \| AutoCompleteOptionObject>` | `[]` | 建议候选项列表 |
| `placeholder` | `string` | `'请输入'` | 占位提示 |
| `clearable` | `boolean` | `false` | 是否显示清空按钮 |
| `disabled` | `boolean` | `false` | 是否禁用输入 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 输入框尺寸 |
| `status` | `'default' \| 'warning' \| 'error'` | `'default'` | 表单校验状态 |
| `empty-text` (`emptyText`) | `string` | `'无匹配建议'` | 无候选时的提示文案 |
| `show-empty` (`showEmpty`) | `boolean` | `false` | 无匹配项时是否仍展开空提示面板 |

## 事件与插槽

- 事件：`@select`（选中候选值 `selected: string`）、`@update-value` / `@updateValue`、`@focus`、`@blur`、`@clear`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 采用输入组件相对定位下拉浮层 + 透明全屏点击关闭遮罩，不抢占页面唯一的 `<page-container>` 槽位，避免软键盘因切全屏遮罩而意外收起。
- 未支持的 Naive UI props：`append`、`get-show`、`render-label`、`render-option`、`input-props`、`menu-props`。
