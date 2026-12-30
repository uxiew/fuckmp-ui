# NBackTop

悬浮于屏幕右下角的返回顶部按钮，同时兼容 WebView 页面级 `wx.pageScrollTo` 与 Skyline `<scroll-view>` 受控回顶模式。

## 导入

```ts
import NBackTop from 'fuckmp-ui/back-top'
import type { BackTopProps } from 'fuckmp-ui/back-top/types'
```

## 说明与视觉动效

- 对齐 Naive UI 圆形/胶囊悬浮按钮视觉：纯白表面配 `1px` 柔灰描边与单层轻投影，点击按压时切换为 `#18a058` 绿色高亮并轻微缩放至 `0.94`。
- **常驻缩放浮现动效**：按钮节点常驻视图树，当 `scrollTop >= visibilityHeight` 或 `v-model:show` 为真时，从 `scale(0.75) translate3d(0, 10px, 0)` + `opacity: 0` 以 `0.24s var(--fmp-ui-bezier)` 平滑浮现；隐藏状态下自动阻断点击回调，无需在 WXSS 中使用触发告警的 `pointer-events`。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：手动受控显隐状态。
- `scrollTop?: number`（默认 `0`）：外部传入的当前页面或 `<scroll-view>` 纵向滚动距离（`>= visibilityHeight` 时自动显示）。
- `visibilityHeight?: number`（默认 `180`）：触发按钮显现的滚动阈值高度（单位 `px`）。
- `right?: number`（默认 `24`）：距视口右侧距离（单位 `px`）。
- `bottom?: number`（默认 `40`）：距视口底部距离（单位 `px`）。
- `duration?: number`（默认 `300`）：调用 `wx.pageScrollTo` 平滑回顶的动画时长（单位 `ms`）。

## 事件与插槽

- 事件 `@click`：可见状态下点击按钮触发（Skyline `<scroll-view>` 场景可在此回调中重置 `scroll-top` 为 `0`）。
- 事件 `@update-show`：点击回顶自动收起时触发，参数为 `false`。
- 默认插槽：在向上箭头右侧追加自定义文字（自动撑开为胶囊按钮）。

## 小程序适配与未支持 Web 属性

- 微信小程序自定义组件内部无法自动订阅宿主页的 `onPageScroll`，且 Skyline 引擎使用 `<scroll-view>` 而非全局页面滚动；请将页面 `onPageScroll` 或 `<scroll-view @scroll>` 的 `scrollTop` 传入 `:scroll-top` 属性。
- 未支持的 Naive UI props：`listen-to`、`to`（小程序无任意 DOM 节点滚动监听器挂载）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/back-top.vue)
