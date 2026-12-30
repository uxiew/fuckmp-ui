# NSelect 选择器

## 导入

```ts
import NSelect from 'fuckmp-ui/select'
import type {
  SelectModelValue,
  SelectOption,
  SelectProps,
  SelectSize,
  SelectStatus,
  SelectValue
} from 'fuckmp-ui/select/types'
```

## 说明与视觉动效

`NSelect` 对齐 Naive UI `n-select`，针对小程序触控手势采用原生 `<page-container position="bottom">` 底部圆角面板，内置 `filterable` 即时关键词检索、`maxTagCount` 多选标签折叠计数（如 `WXML、WXS +1`）、`0.25s var(--fmp-ui-bezier)` 箭头翻转与 `NFormItem` 联动校验。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/select.vue](../../examples/ui-showcase/src/pages/select.vue)。

## Props 与 v-model

- `v-model:value`：`SelectValue | SelectValue[] | null`，默认 `null`，当前选中值。
- `v-model:show`：`boolean`，默认 `false`，底部选项面板显隐。
- `defaultValue`：`SelectModelValue`，默认 `null`，非受控初始默认值。
- `options`：`SelectOption[]`，默认 `[]`，选项数组（`{ label, value, disabled? }`）。
- `placeholder`：`string`，默认 `'请选择'`。
- `disabled`：`boolean`，默认 `false`。
- `clearable`：`boolean`，默认 `false`，有选中项时显示清空按钮。
- `multiple`：`boolean`，默认 `false`，多选模式。
- `filterable`：`boolean`，默认 `false`，在底部面板顶部开启实时关键词搜索栏。
- `maxTagCount`：`number`，默认 `0`（不折叠），多选超出该数量时以 `+N` 折叠展示。
- `emptyText`：`string`，默认 `'暂无可选项'`，无匹配项提示文案。
- `size`：`'small' | 'medium' | 'large'`，默认继承 `NFormItem` 或 `'medium'`。
- `status`：`'success' | 'warning' | 'error'`，默认继承 `NFormItem` 校验状态。
- `title`：`string`，默认 `''`，底部面板标题。

## 事件与插槽

- `@change`：选中或清空后触发，载荷为最新值。
- `@clear`：点击清空按钮后触发。
- `@search`：`filterable` 搜索词输入或清空时触发，载荷为当前查询词。

## 小程序适配与未支持 Web 属性

- 采用原生 `<page-container>` 避免 Web 浮动弹层被小程序 `scroll-view` 或原生组件裁剪（同一页面同时仅允许展开一个 `<page-container>`）。
- 未支持的 Naive UI props：`remote`、`tag`、`virtual-scroll`、`consistent-menu-width`、`render-label`、`render-option`。
