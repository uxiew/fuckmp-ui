# NMessage 与 useMessage

对标 Naive UI `NMessageProvider` + `useMessage()` 的小程序原生零动态挂载全局轻提示方案：由页面内受控 `<NMessage>` 胶囊宿主搭配编译期静态内联展开的 `useMessage()` 组合式函数组成。

## 导入

```ts
import NMessage from 'fuckmp-ui/message'
import { useMessage } from 'fuckmp-ui/message/composable'
import type { MessageProps, MessageType } from 'fuckmp-ui/message/types'
```

## 说明与视觉动效

- 白底圆角悬浮卡片配柔和阴影与 Naive UI 五种语义状态图标（`info` `#2080f0`、`success` `#18a058`、`warning` `#f0a020`、`error` `#d03050`，以及双圆裁剪旋转 `loading` 环）。
- **双向滑入与两阶段退场动效**：唤起消息时播放顶部下滑缩放淡入关键帧（`@keyframes fmp-ui-message-in`，`.22s var(--fmp-ui-bezier-ease-out)`）；计时器到期或手动点击关闭时，不会直接销毁节点，而是先进入 `180ms` `closing` 阶段播放上滑缩放淡出关键帧（`@keyframes fmp-ui-message-out`）再卸载，若退场中途触发新消息则通过单调递增序号无缝抢占切回入场态。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控控制提示胶囊显隐（通常绑定 `useMessage()` 返回的 `messageShow`）。
- `type?: 'info' | 'success' | 'warning' | 'error' | 'loading'`（默认 `'info'`）：消息提示语义类型。
- `content?: string`（默认 `''`）：消息文本内容。
- `closable?: boolean`（默认 `false`）：是否在胶囊右侧显示手动关闭按钮。
- `safeAreaInsetTop?: boolean`（默认 `true`）：是否自动通过 `wx.getWindowInfo()` 避让状态栏与默认导航栏高度（`statusBarHeight + 44 + topOffset`）。
- `topOffset?: number`（默认 `12`）：顶部额外像素偏移量。

## 事件与插槽

- 事件 `@close`：点击手动关闭按钮时触发。
- 默认插槽：未传 `content` 属性时可放入自定义提示文本节点。
- 静态组合式函数 `useMessage(defaultDuration = 2200)`（由 `fuckmp` 编译器在页面/组件编译期零运行时开销静态展开）：
  - 响应式状态：`messageShow`、`messageType`、`messageContent`（直接绑定到模板中的 `<NMessage v-model:show="messageShow" :type="messageType" :content="messageContent" />`）。
  - 命令式触发方法：`info(text, duration?)`、`success(text, duration?)`、`warning(text, duration?)`、`error(text, duration?)`、`loading(text, duration = 0)`、`openMessage(type, text, duration?)`、`hideMessage()`（页面卸载时自动清理未决定时器）。

## 小程序适配与未支持 Web 属性

- 微信小程序不存在跨页面全局 `document.body`，因此每个需要富样式提示的页面放置一个轻量 `<NMessage>` 宿主即可（未显示时 `wx:if` 不挂载任何节点）。
- 未支持的 Naive UI props：`NMessageProvider` 的 `to`、`max` 多条消息堆叠队列、`placement`（固定顶部居中）、`keep-alive-on-hover`、`container-style`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/message.vue)
