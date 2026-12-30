# NSelect

基于微信原生 `<page-container position="bottom" round>` 实现的单选与多选选择器组件，视觉样式、激活光晕及表单联动对齐 Naive UI `NSelect`。

## 导入

```ts
import NSelect from 'fuckmp-ui/select'
import type { SelectModelValue, SelectOption, SelectProps, SelectSize, SelectStatus, SelectValue } from 'fuckmp-ui/select/types'
```

## 说明与视觉动效

- 触发框默认高度 `34px`、圆角 `3px`，多选模式自动以顿号 `、` 汇总已选项标签，弹层内激活项呈现 Naive UI 标志性的浅绿高亮底色与右侧 `✓` 对勾。
- **激活光晕与箭头 `180deg` 翻转**：点击展开选择器时，触发框在 `.25s var(--fmp-ui-bezier)` 内平滑点亮主色边框与单层外发光环，右侧箭头同步 `180deg` 旋转；底部弹层由原生 `<page-container :duration="240">` 驱动圆角滑入，选项行具备按压底色过渡。

## Props 与 v-model

- `v-model:value`（单选为 `string | number | null`，多选为 `Array<string | number>`，默认 `null`）：当前选中值。
- `v-model:show`（`boolean`，默认 `false`）：受控控制底部选项面板显隐。
- `options?: SelectOption[]`（默认 `[]`）：选项数组，结构为 `{ label: string, value: string | number, disabled?: boolean }`。
- `placeholder?: string`（默认 `'请选择'`）：未选择任何项时的占位文案。
- `title?: string`（默认 `''`）：底部弹层标题栏文本（未传时回退为 `placeholder`）。
- `multiple?: boolean`（默认 `false`）：是否开启多选模式（多选点选后保持面板打开，点击右上角「完成」或遮罩收起）。
- `clearable?: boolean`（默认 `false`）：非禁用且存在选中项时是否显示一键清除按钮。
- `disabled?: boolean`（默认 `false`）：是否禁用选择器（自动继承 `NForm` / `NFormItem` 禁用态）。
- `size?: 'small' | 'medium' | 'large'`（默认继承 `NFormItem` 或 `'medium'`）：触发框高度规格。
- `status?: 'success' | 'warning' | 'error'`（默认继承 `NFormItem` 校验状态）：状态边框与激活光晕色。

## 事件与插槽

- 事件 `@change`：选中项变更或清空时触发，参数为最新 `SelectModelValue`。
- 事件 `@clear`：点击清除按钮清空选择时触发。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 采用原生 `<page-container>` 底部圆角面板替代 Web 绝对定位浮层，彻底规避小程序 `overflow: hidden` 祖先裁剪与原生组件层级遮挡问题；面板关闭后自动通知 `NFormItem` 执行 `blur` 校验。
- 未支持的 Naive UI props：`filterable`、`remote`、`tag` 动态创建选项、`virtual-scroll`、`max-tag-count`、`render-label`、`render-option`、`render-tag`、`consistent-menu-width`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/select.vue)
