# NDrawerContent 抽屉内容

对齐 Naive UI `n-drawer-content` 的抽屉内部结构容器，提供标准三段式头部（标题 + 可选关闭按钮）、`<scroll-view>` 滚动主体与底栏操作区，并通过原生 `relations` 自动调用父级 `<NDrawer>` 的收起动作。

## 导入

```ts
import NDrawerContent from 'fuckmp-ui/drawer-content'
import type { DrawerContentProps } from 'fuckmp-ui/drawer-content/types'
```

## 说明与视觉动效

- 基于 `useSlots()` 编译期静态插槽检测，当未传 `title` / `closable` / `#header` 或未传 `#footer` 时，自动裁剪对应包裹节点，消除多余分割线与空内边距。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/drawer-content.vue](../../examples/ui-showcase/src/pages/drawer-content.vue)。

## Props 与 v-model

- `title?: string`（默认 `''`）：抽屉头部标题文本。
- `closable?: boolean`（默认 `false`）：是否在头部右侧显示关闭按钮（点击时触发 `@close` 并自动收起父级 `NDrawer`）。
- `bordered?: boolean`（默认 `true`）：是否为头部与底栏渲染 `1px` 分割线。
- `nativeScrollbar?: boolean`（默认 `true`）：主体区是否使用微信原生 `<scroll-view scroll-y>` 滚动容器。

## 事件与插槽

- 事件 `@close`：点击右上角关闭按钮时触发。
- 插槽：`default` 默认插槽（抽屉主体内容）、`#header`（自定义头部标题内容）、`#footer`（固定底栏按钮区）。

## 小程序适配与未支持 Web 属性

- 宿主节点预置 `fmp-host-style` 纵向弹性满高声明，确保在 WebView 与 Skyline `<page-container>` 内均能撑满抽屉面板并激活内部滚动。
- 未支持的 Naive UI props：`body-class` / `body-style`、`body-content-class` / `body-content-style`、`header-class` / `header-style`、`footer-class` / `footer-style`、`scrollbar-props`。
