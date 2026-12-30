# NCollapse

手风琴与多面板折叠容器组件，与 `NCollapseItem` 通过微信原生 `relations` 双向同步展开面板列表、箭头位置与禁用状态。

## 导入

```ts
import NCollapse from 'fuckmp-ui/collapse'
import NCollapseItem from 'fuckmp-ui/collapse-item'
import type { CollapseArrowPlacement, CollapseContext, CollapseItemHeaderClickInfo, CollapseName, CollapseProps } from 'fuckmp-ui/collapse/types'
```

## 说明与视觉动效

- 分割线颜色对齐 Naive UI `rgb(239, 239, 245)`，开启 `accordion` 时自动保证同一时刻最多展开一个子面板。
- 容器负责协调展开态集合并将 `arrowPlacement` 与 `disabled` 实时广播给子级 `NCollapseItem`；箭头旋转与实测高度平滑展开过渡由各子面板在本地执行。

## Props 与 v-model

- `v-model:expanded-names`（`Array<string | number>`，默认 `[]`）：当前处于展开状态的子面板 `name` 数组。
- `accordion?: boolean`（默认 `false`）：是否开启手风琴单面板互斥展开模式。
- `disabled?: boolean`（默认 `false`）：是否统一禁用全部子面板的点击切换。
- `bordered?: boolean`（默认 `true`）：是否显示容器顶部分割线及子项底部分割线。
- `arrowPlacement?: 'left' | 'right'`（默认 `'left'`）：统一控制子面板折叠箭头的摆放位置（左置紧贴标题或右置贴边）。

## 事件与插槽

- 事件 `@item-header-click`（`itemHeaderClick`）：点击任一可用子面板头部切换展开态时触发，参数为 `{ name: string | number; expanded: boolean }`。
- 默认插槽：放置一个或多个 `NCollapseItem`。

## 小程序适配与未支持 Web 属性

- 为避免联合类型在小程序 `properties` 观察器中的歧义，`v-model:expanded-names` 即使在 `accordion` 模式下也统一保持 `Array<string | number>` 类型。
- 未支持的 Naive UI props：`default-expanded-names`、`display-directive`、`trigger-areas`、`cascade`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/collapse.vue)
