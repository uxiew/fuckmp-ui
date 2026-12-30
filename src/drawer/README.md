# NDrawer

基于微信原生 `<page-container>` 封装的四向滑出抽屉面板组件，既支持与 Naive UI 一致的 `<NDrawer><NDrawerContent>` 标准组合写法，也兼容直接在 `<NDrawer title="...">` 上声明标题的轻量写法。

## 导入

```ts
import NDrawer from 'fuckmp-ui/drawer'
import NDrawerContent from 'fuckmp-ui/drawer-content'
import type { DrawerContext, DrawerPlacement, DrawerProps } from 'fuckmp-ui/drawer/types'
```

## 说明与视觉动效

- 当默认插槽内放置 `<NDrawerContent>`（未直接在 `NDrawer` 上传 `title` / `#header` / `#footer`）时，通过 `useSlots()` 自动交出完整面板布局控制权，并向后代 `NDrawerContent` 提供 `closeDrawer` 关闭上下文。
- `right` / `top` / `bottom` 驱动微信原生 `<page-container :duration="260">` 原生滑入与遮罩渐变；`placement="left"` 通过 `@keyframes fmp-ui-drawer-left-in` 补齐左侧滑入动效。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控控制抽屉面板显隐。
- `placement?: 'right' | 'left' | 'top' | 'bottom'`（默认 `'right'`）：抽屉滑出边缘方向。
- `title?: string`（默认 `''`）：简写模式下的抽屉顶部标题文本。
- `width?: number | string`（默认回退 `defaultWidth`）：左右方向抽屉的宽度。
- `defaultWidth?: number | string`（默认 `280`）：左右方向抽屉的默认宽度。
- `height?: number | string`（默认回退 `defaultHeight`）：上下方向抽屉的高度。
- `defaultHeight?: number | string`（默认 `280`）：上下方向抽屉的默认高度。
- `closable?: boolean`（默认 `true`）：简写模式下是否在头部右侧渲染关闭按钮。
- `maskClosable?: boolean`（默认 `true`）：点击遮罩空白处是否自动收起抽屉。
- `showMask?: boolean`（默认 `true`）：是否显示半透明背景遮罩。
- `round?: boolean`（默认 `false`）：上下抽屉是否开启原生圆角边缘。

## 事件与插槽

- 事件 `@close`：点击关闭按钮（含内部 `NDrawerContent` 关闭按钮）时触发。
- 事件 `@mask-click`（`maskClick`）：点击遮罩区域时触发。
- 事件 `@after-leave`（`afterLeave`）：抽屉退场动画完全结束时触发。
- 默认插槽：放置 `<NDrawerContent>` 子组件，或简写模式下直接放置抽屉正文。
- 插槽 `#header`：简写模式下的自定义头部区。
- 插槽 `#footer`：简写模式下的固定底栏区。

## 小程序适配与未支持 Web 属性

- 内置物理返回手势拦截与双引擎一致的滚动容器。
- 未支持的 Naive UI props：`to`、`teleport`、`resizable`、`trap-focus`、`auto-focus`、`close-on-esc`、`block-scroll`、`display-directive`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/drawer.vue)
