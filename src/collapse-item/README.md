# NCollapseItem

折叠面板子项组件，通常嵌套于 `NCollapse` 内使用，未包裹 `NCollapse` 时亦可降级为本地独立折叠卡片。

## 导入

```ts
import NCollapseItem from 'fuckmp-ui/collapse-item'
import type { CollapseItemProps } from 'fuckmp-ui/collapse-item/types'
```

## 说明与视觉动效

- **双引擎安全实测高度展开动效**：Skyline 渲染引擎不支持 Web 端常见的 `grid-template-rows: 0fr -> 1fr` 过渡，因此 `NCollapseItem` 通过 `useTemplateRef`（编译为 `createSelectorQuery().in(this)`）实测正文容器真实高度，配合 `max-height` + `opacity`（`.26s var(--fmp-ui-bezier)`）实现丝滑展开与收起。
- **箭头旋转与头部按压反馈**：展开时折叠箭头做 `.2s` `90deg` 顺时针平滑旋转（右置箭头由朝右转为朝下），头部同时提供按压透明度反馈。

## Props 与 v-model

- `name: string | number`（必填）：面板唯一标识，对应父级 `NCollapse` `v-model:expanded-names` 中的项。
- `title?: string`（默认 `''`）：面板头部标题文字（可通过 `#header` 插槽覆盖）。
- `disabled?: boolean`（默认 `false`）：禁用当前面板折叠切换（亦自动继承父级 `NCollapse` 的 `disabled`）。
- `arrowPlacement?: 'left' | 'right'`（默认继承父级 `NCollapse` 的 `arrowPlacement`，未嵌套时默认 `'left'`）：当前面板折叠箭头位置。

## 事件与插槽

- 事件：点击头部会通知父级 `NCollapse` 更新 `v-model:expanded-names` 并派发 `itemHeaderClick`。
- 默认插槽：折叠面板展开后呈现的正文内容。
- 插槽 `#header`：自定义标题区域内容（传入时替代 `title` 文本）。
- 插槽 `#header-extra`：标题栏右侧附加状态或徽标区。

## 小程序适配与未支持 Web 属性

- 内容节点保持在组件树内以便随时测量高度并执行收起过渡；若展开后内部异步加载了更高内容，组件会在展开态变化后的下一拍自动重新测量校准。
- 未支持的 Naive UI props：`display-directive`、`theme`、`theme-overrides`（不提供 `#arrow` 插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/collapse-item.vue)
