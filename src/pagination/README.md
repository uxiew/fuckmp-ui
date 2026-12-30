# NPagination

适配小程序触控热区的分页导航器组件，支持按总页数或总条数换算、滑窗省略号快速跳页以及移动端精简 `当前页 / 总页数` 模式。

## 导入

```ts
import NPagination from 'fuckmp-ui/pagination'
import type { PaginationProps, PaginationSize } from 'fuckmp-ui/pagination/types'
```

## 说明与视觉动效

- 页码按钮激活描边、主色文字 `#18a058` 与字号比例对齐 Naive UI `NPagination`。
- 页码切换与上下页点击时，按钮描边、背景色与文字色具备 `.2s var(--fmp-ui-bezier)` 平滑过渡，同时结合原生 `hover-class` 提供即时按压底色反馈。

## Props 与 v-model

- `v-model:page`（`number`，默认 `1`）：当前激活页码（从 `1` 开始）。
- `pageCount?: number`（默认 `1`）：总页数（当未显式传入非负 `itemCount` 时生效）。
- `itemCount?: number`（默认 `-1` 哨兵值，表示未传入）：总数据条数；传入 `>= 0` 的数值时优先按 `Math.ceil(itemCount / pageSize)` 自动折算总页数。
- `pageSize?: number`（默认 `10`）：每页条数（配合 `itemCount` 计算总页数）。
- `pageSlot?: number`（默认 `5`，最小钳制为 `5`）：常规模式下最多同时展示的页码按钮槽位数，超出自动折叠为 `…` 快速跳页按钮。
- `simple?: boolean`（默认 `false`）：是否启用移动端紧凑简洁模式（仅渲染上一页、`当前页 / 总页数` 与下一页）。
- `disabled?: boolean`（默认 `false`）：是否整器禁用翻页交互。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：页码按钮尺寸档位（`26 / 32 / 36 px`）。
- `prevText?: string`（默认 `'‹'`）：上一页按钮文本或符号。
- `nextText?: string`（默认 `'›'`）：下一页按钮文本或符号。

## 事件与插槽

- 事件 `@change`：有效切换页码时触发，参数为新的页码 `number`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 微信小程序 `Component.properties` 会把无默认值的 `Number` 属性初始化为 `0`，组件内部采用 `itemCount: -1` 哨兵默认值，确保仅传 `:page-count="12"` 与传 `:item-count="0"` 两种场景均准确无歧义。
- 未支持的 Naive UI props：`show-size-picker`、`page-sizes`、`show-quick-jumper`、`display-order`、`prefix` / `suffix` 渲染函数、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/pagination.vue)
