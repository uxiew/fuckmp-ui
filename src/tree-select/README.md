# NTreeSelect 树型选择

## 导入

```ts
import NTreeSelect from 'fuckmp-ui/tree-select'
import type { TreeSelectOption, TreeSelectProps } from 'fuckmp-ui/tree-select/types'
```

## 说明与视觉动效

`NTreeSelect` 对标 Naive UI `n-tree-select`，将触发选择器与底部 `<page-container :duration="240" position="bottom" round>` 扁平化零递归树面板合二为一。内置环引用防护、最大深度 `<= 32` 与可见节点预算 `<= 500` 上限，折叠箭头采用 `0.18s` `90deg` 旋转动画，支持单选即关、多选持续勾选与实时搜索过滤。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/tree-select.vue](../../examples/ui-showcase/src/pages/tree-select.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string \| string[]` | `''` | 当前选中节点 `key` 或数组 |
| `v-model:show` | `boolean` | `false` | 控制底部树抽屉显隐 |
| `options` | `TreeSelectOption[]` | `[]` | 树形节点数据 |
| `multiple` | `boolean` | `false` | 是否开启多选 |
| `filterable` | `boolean` | `false` | 是否在抽屉顶部展示关键词过滤框 |
| `clearable` | `boolean` | `false` | 是否展示清空按钮 |
| `default-expand-all` (`defaultExpandAll`) | `boolean` | `true` | 初始是否展开全部父节点 |
| `placeholder` | `string` | `'请选择节点'` | 触发框未选占位提示 |
| `filter-placeholder` (`filterPlaceholder`) | `string` | `'输入关键词过滤节点'` | 搜索框占位提示 |
| `title` | `string` | `'选择树节点'` | 底部抽屉标题 |
| `disabled` | `boolean` | `false` | 是否禁用 |

## 事件与插槽

- 事件：`@change`（选中项变更载荷）、`@clear`、`@update-show` / `@updateShow`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 注意：同页同时只能展开一个 `<page-container>`（`show = true`）。
- 未支持的 Naive UI props：`cascade`、`check-strategy`、`virtual-scroll`、`on-load`、`render-label`。
