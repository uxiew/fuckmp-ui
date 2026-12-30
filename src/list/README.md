# NList

结构化列表外框容器组件，通过微信原生 `relations` 向子级 `NListItem` 统一下发分割线与点击按压高亮策略。

## 导入

```ts
import NList from 'fuckmp-ui/list'
import NListItem from 'fuckmp-ui/list-item'
import type { ListContext, ListProps } from 'fuckmp-ui/list/types'
```

## 说明与视觉动效

- 对齐 Naive UI 浅色列表容器：白底表面、`rgb(239, 239, 245)` 细分割线，开启 `bordered` 时呈现 `1px rgb(224, 224, 230)` 外框与 `3px` 圆角。
- 容器本身无位移变换，开启 `clickable` 或 `hoverable` 后，所有未禁用的子级 `NListItem` 自动获得视图线程按压底色平滑过渡。

## Props 与 v-model

- `bordered?: boolean`（默认 `false`）：是否显示列表外边框与圆角。
- `hoverable?: boolean`（默认 `false`）：是否为子列表项统一开启触控按压反馈样式。
- `clickable?: boolean`（默认 `false`）：是否将子列表项统一设为可点击交互行。
- `showDivider?: boolean`（默认 `true`）：是否在子列表项之间渲染底部分割线。

## 事件与插槽

- 事件：无容器级事件（点击事件在具体 `NListItem` 上监听 `@click`）。
- 默认插槽：放置若干 `NListItem` 子项。
- 插槽 `#header`：列表顶部标题说明栏。
- 插槽 `#footer`：列表底部汇总或补充说明栏。

## 小程序适配与未支持 Web 属性

- 通过静态 `provide` / `inject` 编译为微信原生 `relations`，无需手动给每一行重复传 `showDivider` 与 `clickable`。
- 未支持的 Naive UI props：`size`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/list.vue)
