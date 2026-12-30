# NBreadcrumbItem

与 `NBreadcrumb` 配合使用的单个面包屑路径节点，支持继承父级分隔符、单项覆盖分隔符、点击按压高亮与小程序路由跳转。

## 导入

```ts
import NBreadcrumbItem from 'fuckmp-ui/breadcrumb-item'
import type { BreadcrumbItemProps } from 'fuckmp-ui/breadcrumb-item/types'
```

## 说明与视觉动效

- 对齐 Naive UI 排版对比度：前置层级使用 `rgb(118, 124, 130)` 次级字色，末尾当前项（`last`）使用 `rgb(31, 34, 37)` 加粗字重。
- **零 `setData` 按压高亮**：可点击项通过原生 `hover-class` 在视图层触发浅绿圆角底色与主题绿字色过渡（`0.2s var(--fmp-ui-bezier)`），触控响应零跨线程延迟。

## Props 与 v-model

- `label?: string`（默认 `''`）：节点展示文本。
- `separator?: string`（默认 `''`）：覆盖父级 `NBreadcrumb` 下发的分隔符。
- `href?: string`（默认 `''`）：点击时自动调用 `wx.navigateTo({ url: href })` 跳转的小程序页面路径。
- `clickable?: boolean`（默认 `false`）：显式开启点击反馈并允许派发 `@click` 事件。
- `disabled?: boolean`（默认 `false`）：禁用点击与路由跳转。
- `last?: boolean`（默认 `false`）：标记为最后一级节点（加粗高亮并隐藏尾部分隔符）。

## 事件与插槽

- 事件 `@click`：节点处于可交互态（`clickable=true` 或配置了 `href`，且未禁用）时点击触发。
- 默认插槽：自定义节点文本或前置图标内容。
- 具名插槽 `#separator`：自定义补充尾部分隔符内容。

## 小程序适配与未支持 Web 属性

- 微信小程序自定义组件无 `:last-child` 跨宿主伪类，请为末尾项传入 `last` 以隐藏尾部分隔符。
- 未支持的 Naive UI props：`target`、`rel`（小程序内通过 `href` 执行 `wx.navigateTo` 页面跳转）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/breadcrumb-item.vue)
