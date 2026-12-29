# NInputNumber

`import NInputNumber from 'fuckmp-ui/input-number'`

数字步进输入组件，支持 `v-model:value`、`min`、`max`、`step`（自动按小数位消除浮点累加误差）、`precision`、`size`（`tiny` / `small` / `medium` / `large`）、`disabled`、`readonly`、`show-button`、`placeholder` 与 `status`（`success` / `warning` / `error`）。支持 `prefix`、`suffix` 插槽以及 `focus`、`blur` 事件。

未支持的 Naive UI props：`clearable`、`bordered`、`button-placement`、`keyboard`、`loading`、`parse`、`format`、`validator`、`update-value-on-input`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/input-number.vue)
