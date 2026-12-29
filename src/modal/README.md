# NModal

`import NModal from 'fuckmp-ui/modal'`

基于微信小程序原生 `<page-container>` 实现的受控模态框组件（无需浏览器端 `Teleport`，原生支持物理返回手势拦截与双引擎弹层渲染）。支持 `v-model:show`、`preset`（`dialog` / `card`）、`title`、`content`、`closable`、`mask-closable`、`positive-text`、`negative-text`、`position`（`center` / `bottom` / `top` / `right`）与 `round`。提供默认内容插槽及 `header`、`footer`、`action` 插槽，派发 `positiveClick`、`negativeClick`、`close`、`maskClick`、`afterLeave` 事件。

注意：受微信原生限制，同一页面同一时刻仅建议激活一个可见 `<page-container>` 实例。

未支持的 Naive UI props：`to`、`teleport`、`trap-focus`、`auto-focus`、`close-on-esc`、`block-scroll`、`display-directive`、`transform-origin`、`loading`、`type`、`bordered`、`segmented`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/modal.vue)
