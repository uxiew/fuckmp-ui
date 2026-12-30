# NListItem

结构化列表行组件，既可放入 `NList` 中继承分割线与交互态，也可在卡片或设置页中独立作为信息导航行使用。

## 导入

```ts
import NListItem from 'fuckmp-ui/list-item'
import type { ListItemProps } from 'fuckmp-ui/list-item/types'
```

## 说明与视觉动效

- 支持主标题、次级描述、前缀图标区、后缀状态区与右侧跳转箭头排版，色值对齐 Naive UI 一级与次级文字色。
- 当处于可交互状态（自身传 `clickable` / `showArrow` 或继承父级 `NList` 的 `clickable` / `hoverable`）且未禁用时，采用原生 `hover-class` 配合 `background-color .2s var(--fmp-ui-bezier)` 提供零 `setData` 触控按压高亮过渡。

## Props 与 v-model

- `title?: string`（默认 `''`）：列表项主标题文本。
- `description?: string`（默认 `''`）：主标题下方的辅助说明文本。
- `clickable?: boolean`（默认 `false`）：是否显式启用按压反馈态。
- `showArrow?: boolean`（默认 `false`）：是否在最右侧展示导航右箭头 `›`（开启时自动激活按压反馈）。
- `disabled?: boolean`（默认 `false`）：是否禁用当前行（半透明显示并拦截 `@click` 事件）。

## 事件与插槽

- 事件 `@click`：非禁用状态下点击列表行时触发，透传原生 `tap` 事件对象。
- 默认插槽：主内容区附加或替代内容（位于 `title` / `description` 之后）。
- 插槽 `#prefix`：行首前缀区域（如头像、图标或状态标签）。
- 插槽 `#suffix`：行尾后缀区域（位于右侧导航箭头之前，常放当前值、徽标或开关）。

## 小程序适配与未支持 Web 属性

- 若行尾 `#suffix` 内嵌了 `NSwitch` 等独立交互组件，建议外层阻止冒泡或不在整行重复绑定互斥操作。
- 未支持的 Naive UI props：`theme`、`theme-overrides`（Naive UI Web 端使用 `#prefix` 与 `#suffix` 同名插槽，本组件已完全对齐并额外提供便捷 `title` / `description` / `showArrow` props）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/list-item.vue)
