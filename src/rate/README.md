# NRate

`import NRate from 'fuckmp-ui/rate'`

星级评分组件，支持 `v-model:value`、`count`（默认 `5`，动态数值区间 `1..count`）、`size`（`small` / `medium` / `large` 或像素数字）、`readonly`、`disabled`、`clearable`（再次点击当前星级清零）与 `color`（默认 `#f0a020`）。

未支持的 Naive UI props：`allow-half`、`default-value`、`on-activate`、`theme`、`theme-overrides` 以及自定义图标默认作用域插槽。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/rate.vue)
