# NCollapse

`import NCollapse from 'fuckmp-ui/collapse'`

折叠面板容器，配合 `NCollapseItem` 通过微信原生 `relations` 同步展开态。支持 `v-model:expanded-names`（字符串或数字数组）、`accordion`（手风琴单开模式）、`disabled` 与 `bordered`，点击子面板头部时派发 `itemHeaderClick` 事件。

未支持的 Naive UI props：`default-expanded-names`、`arrow-placement`、`display-directive`、`trigger-areas`、`theme`、`theme-overrides`（`v-model:expanded-names` 在本库中统一收敛为数组类型，不接受非数组单值）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/collapse.vue)
