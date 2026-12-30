# NCascader

基于微信原生 `<page-container position="bottom" round>` 与多级面包屑导航实现的树形级联选择器，自动联动 `NFormItem` 表单状态。

## 导入

```ts
import NCascader from 'fuckmp-ui/cascader'
import type { CascaderCheckStrategy, CascaderOption, CascaderProps, CascaderSize, CascaderStatus, CascaderValue } from 'fuckmp-ui/cascader/types'
```

## 说明与视觉动效

- 触发框高度、圆角、占位符色值对齐 Naive UI 选择器；已选路径通过编译器 WXS 静态降级 `selectedLabels.join(separatorText)` 在视图层零运行时开销拼接展示。
- **激活光晕与箭头旋转**：打开级联弹层时，触发框呈现主色描边与单层 `2px` 外发光环（`.25s` 过渡），右侧箭头同步 `180deg` 平滑翻转；弹层内面包屑页签与选项行均具备平滑色彩与按压过渡。

## Props 与 v-model

- `v-model:value`（`string | number | null`，默认 `null`）：当前选中的叶子节点值。
- `v-model:show`（`boolean`，默认 `false`）：受控控制底部级联面板显隐。
- `options?: CascaderOption[]`（默认 `[]`）：树形级联数据，节点结构为 `{ label: string, value: string | number, disabled?: boolean, children?: CascaderOption[] }`。
- `placeholder?: string`（默认 `'请选择'`）：未选择时的占位提示文案。
- `title?: string`（默认 `''`）：底部弹层顶部标题（未传时回退为 `placeholder`）。
- `separator?: string`（默认 `' / '`）：完整路径模式下的层级分隔符。
- `checkStrategy?: 'child' | 'all'`（默认 `'all'`）：`'all'` 回显完整路径，`'child'` 仅回显末级节点文本。
- `clearable?: boolean`（默认 `false`）：非禁用且已选中时是否显示一键清空按钮。
- `disabled?: boolean`（默认 `false`）：是否禁用（亦自动继承外层 `NForm` / `NFormItem` 的禁用状态）。
- `size?: 'small' | 'medium' | 'large'`（默认继承 `NFormItem` 或 `'medium'`）：触发框高度规格。
- `status?: 'success' | 'warning' | 'error'`（默认继承 `NFormItem` 校验状态）：校验状态边框与光晕着色。

## 事件与插槽

- 事件 `@change`：选中叶子节点或清空时触发，参数为 `{ value: CascaderValue | null; pathValues: CascaderValue[] }`。
- 事件 `@clear`：点击清空按钮时触发。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 采用移动端更易触控的底部圆角面板 + 横向滚动面包屑逐级钻取交互，替代桌面端多列悬浮飞出菜单。
- 未支持的 Naive UI props：`multiple`、`cascade`、`filterable`、`remote`、`on-load`、`virtual-scroll`、`expand-trigger`、`show-path`（请使用 `checkStrategy`）、`label-field`、`value-field`、`children-field`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/cascader.vue)
