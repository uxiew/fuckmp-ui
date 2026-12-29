# NNavBar

`import NNavBar from 'fuckmp-ui/nav-bar'`

专为微信小程序自定义导航栏（特别是 Skyline `navigationStyle: "custom"` 页面）设计的顶部导航组件。支持 `title`、`back-text`、`show-back`、`bordered`、`safe-area-inset-top`（自动通过 `wx.getWindowInfo` 读取状态栏高度）、`capsule-padding`（自动通过 `wx.getMenuButtonBoundingClientRect` 预留右上角胶囊宽度）、`auto-navigate-back` 与 `height`。事件 `back` 在点击返回区域时触发；支持默认标题插槽以及 `left`、`right` 插槽。

未支持的 Naive UI props：Naive UI 浏览器端无同名 `NNavBar`（本组件对标 Naive `NPageHeader` 在小程序自定义顶栏场景的原生子集，不支持 `subtitle`、`extra`、`avatar`、`footer`、`theme`、`theme-overrides`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/nav-bar.vue)
