# NTable 表格

## 导入

```ts
import NTable from 'fuckmp-ui/table'
import type { TableCell, TableProps, TableSize } from 'fuckmp-ui/table/types'
```

## 说明与视觉动效

`NTable` 对标 Naive UI `n-table`，用于无需排序、勾选或分页的轻量静态二维规格表（复杂交互表格请使用 `NDataTable`）。全部采用双引擎兼容的 Flex 行列盒模型构建，零 HTML `<table>` 依赖。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/table.vue](../../examples/ui-showcase/src/pages/table.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `headers` | `string[]` | `[]` | 表头列名列表 |
| `rows` | `Array<Array<string \| number>>` | `[]` | 二维单元格数据行 |
| `bordered` | `boolean` | `true` | 是否显示外层边框 |
| `striped` | `boolean` | `false` | 是否开启奇偶斑马纹底色 |
| `single-line` (`singleLine`) | `boolean` | `true` | 为 `true` 时隐藏列间竖线，为 `false` 显示完整网格竖线 |
| `single-column` (`singleColumn`) | `boolean` | `false` | 为 `true` 时隐藏行间横线 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 单元格内边距密度 |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：默认插槽（可在表尾追加自定义汇总行）。

## 小程序适配与未支持 Web 属性

- 小程序 WXML 无原生 `<table>` / `<thead>` / `<tr>` / `<td>` 标签，通过 `headers` + `rows` 属性直接声明。
- 未支持的 Naive UI props：`bottom-bordered`。
