# NDataTable

面向小程序移动视口设计的横向可滚动数据表格组件，采用原生 `<scroll-view scroll-x enable-flex>` + Flex 行列架构还原 Naive UI 表头、斑马纹、列分割线与行点击反馈。

## 导入

```ts
import NDataTable from 'fuckmp-ui/data-table'
import type { DataTableProps, DataTableColumn } from 'fuckmp-ui/data-table/types'
```

## 说明与视觉动效

- 对齐 Naive UI Light 表格色阶：`#fafafc` 固定高度表头、`#efeff5` `1px` 分隔线、`#fafafc` 斑马纹交替行以及行按压 `rgba(24, 160, 88, 0.08)` 浅绿柔和反馈。
- `loading=true` 时覆盖半透明遮罩与 Skyline 兼容的双层半圆裁剪旋转加载环（不使用 `border-radius: 50%` 异色边框）。

## Props 与 v-model

- `columns?: DataTableColumn[]`（默认 `[]`）：列定义数组（每项支持 `key`、`title`、`width`、`align: 'left' | 'center' | 'right'`、`ellipsis`）。
- `data?: Record<string, unknown>[]`（默认 `[]`）：表格行数据数组。
- `rowKey?: string`（默认 `'key'`）：行唯一标识字段名。
- `bordered?: boolean`（默认 `true`）：是否显示外围边框。
- `striped?: boolean`（默认 `false`）：是否启用奇偶行交替斑马纹底色。
- `singleLine?: boolean`（默认 `true`）：为 `true` 时隐藏纵向列间分割线（与 Naive UI 默认一致），设为 `false` 时显示网格竖线。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：单元格字号与内边距规格。
- `loading?: boolean`（默认 `false`）：是否显示表格加载遮罩。
- `emptyText?: string`（默认 `'暂无数据'`）：`data` 为空时的提示文案。
- `maxHeight?: string`（默认 `''`）：指定表体纵向最大滚动高度（如 `'240px'`）。

## 事件与插槽

- 事件 `@row-click`：点击任意数据行时触发，参数为 `{ row: Record<string, unknown>, rowIndex: number }`。
- 默认插槽：位于表格底部的补充汇总或分页栏区域。
- 具名插槽 `#empty`：数据为空时的补充空态插槽内容。

## 小程序适配与未支持 Web 属性

- 微信小程序无原生 HTML `<table>/<thead>/<tbody>/<tr>/<td>`，且 WXML 不支持 Web 端 `render(row)` 返回 VNode；需要复杂卡片布局时可组合 `NList` 或在页面层先将派生展示字符串格式化进 `data`。
- 未支持的 Naive UI props：`virtual-scroll`、`scroll-x`（已默认内置横向滚动）、`pagination`（请组合 `NPagination` 组件）、`summary`、`row-props`、列级 `render` VNode 函数与固定左右冻结列。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/data-table.vue)
