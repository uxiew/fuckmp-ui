# NDrawer

基于微信原生 `<page-container>` 封装的四向滑出抽屉面板组件，支持右、左、上、下四个方向及独立可滚动正文区。

## 导入

```ts
import NDrawer from 'fuckmp-ui/drawer'
import type { DrawerPlacement, DrawerProps } from 'fuckmp-ui/drawer/types'
```

## 说明与视觉动效

- 标题栏、底栏分割线 `rgb(239, 239, 245)` 与关闭按钮样式对齐 Naive UI `NDrawerContent`。
- `right` / `top` / `bottom` 抽屉直接驱动微信原生 `<page-container :duration="260">` 原生滑入与遮罩渐变；微信 `<page-container>` 原生未内置 `position="left"`，本组件在 `placement="left"` 时通过全屏透明容器搭配 `@keyframes fmp-ui-drawer-left-in`（`translateX(-100%) -> 0`）补齐左侧滑入动效，右上角关闭按钮具备视图线程按压过渡。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控控制抽屉面板显隐。
- `placement?: 'right' | 'left' | 'top' | 'bottom'`（默认 `'right'`）：抽屉滑出边缘方向。
- `title?: string`（默认 `''`）：抽屉顶部标题文本。
- `width?: number | string`（默认 `280`）：左右方向抽屉的宽度（数字自动补 `px`，亦可传百分比字符串）。
- `height?: number | string`（默认 `280`）：上下方向抽屉的高度（数字自动补 `px`）。
- `closable?: boolean`（默认 `true`）：是否在头部右侧渲染关闭按钮。
- `maskClosable?: boolean`（默认 `true`）：点击遮罩空白处是否自动收起抽屉。
- `round?: boolean`（默认 `false`）：上下抽屉是否开启原生圆角边缘。

## 事件与插槽

- 事件 `@close`：点击头部关闭按钮时触发。
- 事件 `@mask-click`（`maskClick`）：点击遮罩区域时触发（无论 `maskClosable` 是否开启均会通知）。
- 事件 `@after-leave`（`afterLeave`）：抽屉退场动画完全结束时触发。
- 默认插槽：抽屉中部内置 `<scroll-view scroll-y>` 的可滚动正文内容。
- 插槽 `#header`：自定义头部标题区内容（替代 `title` 文本）。
- 插槽 `#footer`：固定在抽屉底部的操作按钮区。

## 小程序适配与未支持 Web 属性

- 内置正文滚动容器与物理返回键拦截，无需像 Web 端那样分别嵌套 `NDrawer` + `NDrawerContent` 两个组件。
- 未支持的 Naive UI props：`to`、`teleport`、`Resizable` 拖拽调宽、`trap-focus`、`auto-focus`、`close-on-esc`、`block-scroll`、`display-directive`、`default-width` / `default-height`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/drawer.vue)
