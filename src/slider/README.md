# NSlider

基于微信原生 `<slider>` 的滑动输入组件，兼顾拖动跟手与数值区间收敛。

## 导入

```ts
import NSlider from 'fuckmp-ui/slider'
import type { SliderProps } from 'fuckmp-ui/slider/types'
```

## 属性与模型

- `v-model:value`：当前数值（默认 `0`）。
- `min?: number`（默认 `0`）、`max?: number`（默认 `100`）、`step?: number`（默认 `1`）。
- `showTooltip?: boolean`：在右侧显示实时数值徽标。
- `disabled?: boolean`、`activeColor?: string`、`backgroundColor?: string`、`blockSize?: number`。
