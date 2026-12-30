# NInput 输入框

## 导入

```ts
import NInput from 'fuckmp-ui/input'
import type {
  InputInst,
  InputPasswordToggleTrigger,
  InputProps,
  InputSize,
  InputStatus,
  InputType
} from 'fuckmp-ui/input/types'
```

## 说明与视觉动效

`NInput` 对齐 Naive UI `n-input`，封装微信原生 `<input>` 与 `<textarea>`：聚焦时呈现 `2px` 品牌扩散光晕与 `0.25s var(--fmp-ui-bezier)` 边框过渡，支持 `showPasswordOn="click"` 密码显隐切换、`rows` / `autosize` 多行自适应、Skyline 双引擎安全加载转圈（`loading`）、`useSlots()` 空前后缀包裹节点自动剔除，以及与 `NFormItem` 联动的 `blur` / `change` 校验。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/input.vue](../../examples/ui-showcase/src/pages/input.vue)。

## Props 与 v-model

- `v-model:value`：`string`，默认 `''`，受控文本值。
- `defaultValue`：`string`，默认 `''`，非受控初始默认值。
- `placeholder`：`string`，默认 `''`。
- `disabled`：`boolean`，默认 `false`，继承 `NFormItem` 禁用上下文。
- `readonly`：`boolean`，默认 `false`。
- `clearable`：`boolean`，默认 `false`，聚焦且有值时显示清空按钮。
- `round`：`boolean`，默认 `false`，胶囊圆角外观。
- `size`：`'tiny' | 'small' | 'medium' | 'large'`，默认继承 `NFormItem` 或 `'medium'`。
- `type`：`'text' | 'password' | 'textarea'`，默认 `'text'`。
- `status`：`'success' | 'warning' | 'error'`，默认继承 `NFormItem` 校验状态。
- `maxlength`：`number`，默认 `140`。
- `showCount`：`boolean`，默认 `false`，显示字数统计。
- `showPasswordOn`：`'click' | 'mousedown' | ''`，默认 `''`，`type="password"` 时开启密码显隐切换按钮。
- `rows`：`number`，默认 `3`，`type="textarea"` 且未开启 `autosize` 时的可见行数。
- `autosize`：`boolean`，默认 `false`，映射微信 `<textarea auto-height>` 自适应高度。
- `loading`：`boolean`，默认 `false`，尾部显示双引擎安全加载旋转环。

## 事件与插槽

- `@clear`：点击清空按钮后触发。
- `@change`：输入内容发生修改并在失焦确认时触发，载荷为当前字符串（未修改单纯聚焦/失焦零冗余跨组件事件）。
- 插槽：`#prefix` 前缀插槽、`#suffix` 后缀插槽（未传入时通过 `useSlots()` 完全省略外层 `<view>`）。
- 暴露实例方法（`defineExpose`）：`focus()`、`blur()`、`clear()`。

## 小程序适配与未支持 Web 属性

- 微信小程序清空按钮使用 `touchstart` + `tap` 锁定状态，避免点击清除瞬间因 `<input>` 先触发 `blur` 而吞掉清空事件。
- 未支持的 Naive UI props：`pair`、`separator`、`passively-activated`、`allow-input`。
