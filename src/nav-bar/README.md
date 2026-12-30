# NNavBar

专为微信小程序自定义顶部导航栏（尤其是 Skyline 引擎强制 `navigationStyle: "custom"` 页面）设计的安全区自适应顶栏组件。

## 导入

```ts
import NNavBar from 'fuckmp-ui/nav-bar'
import type { NavBarMenuRect, NavBarProps, NavBarWeChatHost, NavBarWindowInfo } from 'fuckmp-ui/nav-bar/types'
```

## 说明与视觉动效

- 底部分割线 `rgb(239, 239, 245)`、一级标题字重与主色返回操作对齐 Naive UI 浅色页头风格；挂载时自动调用 `wx.getWindowInfo()` 与 `wx.getMenuButtonBoundingClientRect()` 读取状态栏高度与右上角微信官方胶囊宽度，避免标题或右侧操作被胶囊遮挡。
- 左侧返回热区支持原生 `hover-class` 触控按压透明度反馈；在页面内嵌局部演示（`capsulePadding=false`）时自动切换对称左右标题安全边距防止过早截断。

## Props 与 v-model

- `title?: string`（默认 `''`）：居中导航栏标题文字。
- `backText?: string`（默认 `''`）：返回箭头右侧附带的文字（如 `'返回'`）。
- `showBack?: boolean`（默认 `true`）：是否显示左侧返回箭头与返回文字。
- `bordered?: boolean`（默认 `true`）：是否显示底部 `1px` 分割线。
- `safeAreaInsetTop?: boolean`（默认 `true`）：是否自动注入顶部系统状态栏高度内边距。
- `capsulePadding?: boolean`（默认 `true`）：是否在右侧自动预留微信小程序右上角胶囊按钮避让宽度。
- `autoNavigateBack?: boolean`（默认 `false`）：点击返回区域时是否自动调用 `wx.navigateBack({ delta: 1 })`。
- `height?: number`（默认 `44`）：导航内容行高度（单位 `px`，不含状态栏安全区）。

## 事件与插槽

- 事件 `@back`：点击左侧返回按钮热区时触发。
- 默认插槽：自定义居中标题区内容（覆盖 `title` 文本）。
- 插槽 `#left`：自定义左侧区域内容（置于返回按钮右侧，或配合 `showBack=false` 完全接管左侧）。
- 插槽 `#right`：右侧自定义操作区（已自动位于右上角官方胶囊左侧安全区内）。

## 小程序适配与未支持 Web 属性

- 在非微信宿主或 Node 测试环境中，若 `wx.getMenuButtonBoundingClientRect` 不可用，组件会自动回退为 `96px` 标准胶囊宽度与 `44px` 内容行高。
- 未支持的 Naive UI props：Naive UI 浏览器端无同名 `NNavBar`（对标 `NPageHeader` 时不支持 `subtitle`、`extra`、`avatar`、`footer`、`theme`、`theme-overrides`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/nav-bar.vue)
