# NRadioButton 按钮式单选

## 导入

```ts
import NRadioButton from 'fuckmp-ui/radio-button'
import type { RadioButtonProps, RadioButtonSize } from 'fuckmp-ui/radio-button/types'
```

## 说明与视觉动效

`NRadioButton` 对齐 Naive UI `n-radio-button`，自动通过 `inject('fmp-ui-radio-group')` 与父级 `NRadioGroup` 建立微信原生 `relations` 关联，选中态具有 `0.22s` 边框与浅绿高亮胶囊平滑过渡。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/radio-button.vue](../../examples/ui-showcase/src/pages/radio-button.vue)。

## Props 与 v-model

- `v-model:checked`：`boolean`，默认 `false`（脱离 `NRadioGroup` 独立使用时生效）。
- `value`：`string | number | boolean`，默认 `''`，在 `NRadioGroup` 中匹配的选项值。
- `label`：`string`，默认 `''`，按钮文本。
- `size`：`'small' | 'medium' | 'large'`，默认 `'medium'`。
- `disabled`：`boolean`，默认 `false`。

## 事件与插槽

- 事件：`change`（点击切换到选中态时触发，载荷 `true`）。
- 插槽：`default` 默认插槽，可补充自定义标签内容。

## 小程序适配与未支持 Web 属性

- 与现有 `NRadioGroup` 共享同一套静态 `provide` / `inject` 上下文，无需修改父组件代码。
- 未支持的 Naive UI props：`name`（小程序无原生 `<input type="radio" name>` 表单提交，统一由 `NRadioGroup` `v-model:value` 受控管理）。
