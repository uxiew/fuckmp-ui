# NTree

高性能扁平化树形控件，在 `computed` 中仅将当前展开可见的节点拍平为一维列表渲染（零自定义组件递归自引用），严格守住微信小程序 `< 1,000` 节点数与 `< 30` 节点深度体验红线。

## 导入

```ts
import NTree from 'fuckmp-ui/tree'
import type { TreeProps, TreeOption, TreeKey } from 'fuckmp-ui/tree/types'
```

## 说明与视觉动效

- **箭头 `90deg` 旋转与复选框缩放动效**：展开/收起时左侧三角指示器以 `0.2s var(--fmp-ui-bezier)` 顺滑旋转 `90deg`；复选框勾选对勾常驻渲染并通过 `scale(0.5 -> 1)` + `opacity` 切换，整行选中态呈现 Naive UI 经典 `rgba(24, 160, 88, 0.12)` 主题浅底高亮。
- 内置 `pattern` 实时搜索过滤：输入关键词时自动保留匹配节点及其祖先路径并展开命中分支。

## Props 与 v-model

- `v-model:expanded-keys`（`Array<string | number>`，默认 `[]`）：当前展开的父节点 key 数组。
- `v-model:selected-keys`（`Array<string | number>`，默认 `[]`）：当前选中的节点 key 数组。
- `v-model:checked-keys`（`Array<string | number>`，默认 `[]`）：`checkable=true` 时当前勾选的节点 key 数组。
- `data?: TreeOption[]`（默认 `[]`）：树形结构数据（每项含 `key`、`label`、`disabled`、`children`）。
- `selectable?: boolean`（默认 `true`）：点击行是否触发节点选中（设为 `false` 时点击非叶子行直接切换展开/收起）。
- `multiple?: boolean`（默认 `false`）：是否允许同时选中多个节点。
- `checkable?: boolean`（默认 `false`）：是否渲染复选框。
- `accordion?: boolean`（默认 `false`）：手风琴模式（展开某一节点时自动收起同级其他兄弟节点）。
- `blockLine?: boolean`（默认 `true`）：整行填满高亮样式。
- `defaultExpandAll?: boolean`（默认 `false`）：初始未指定 `expandedKeys` 时是否自动展开全部非叶子节点。
- `indent?: number`（默认 `20`）：每一层级的左侧缩进宽度（单位 `px`）。
- `pattern?: string`（默认 `''`）：按节点 `label` 大小写不敏感匹配的过滤关键词。
- `emptyText?: string`（默认 `'暂无节点'`）：无数据或搜索无命中时的空态提示文案。

## 事件与插槽

- 事件 `@expand`：节点展开或收起时触发，参数为 `keys: TreeKey[]`。
- 事件 `@select`：节点选中状态变更时触发，参数为 `keys: TreeKey[]`。
- 事件 `@check`：节点复选框切换时触发，参数为 `keys: TreeKey[]`。
- 默认插槽：树列表底部的补充插槽。
- 具名插槽 `#empty`：空态补充节点。

## 小程序适配与未支持 Web 属性

- 微信小程序中若自定义组件递归自引用（`NTreeNode -> NTreeNode`），每层都会多出一层宿主节点并放大组件实例开销；本组件采用单层拍平 + `padding-left` 缩进渲染，未展开分支 **0 个** WXML 节点。
- 未支持的 Naive UI props：`draggable`、`virtual-scroll`、`cascade`、`on-load`、`render-label`、`render-prefix`、`render-suffix`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/tree.vue)
