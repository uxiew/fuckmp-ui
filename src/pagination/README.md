# NPagination

适配小程序触控尺寸的分页导航组件。

## 导入

```ts
import NPagination from 'fuckmp-ui/pagination'
import type { PaginationProps } from 'fuckmp-ui/pagination/types'
```

## 属性与模型

- `v-model:page`：当前页码（从 `1` 开始）。
- `pageCount?: number`：总页数（当未传 `itemCount` 时生效）。
- `itemCount?: number`、`pageSize?: number`：总条数与每页条数（默认 `10`）。
- `pageSlot?: number`：最大展示页码槽数，默认 `5`。
- `simple?: boolean`：简洁模式（仅渲染 `当前页 / 总页数`）。
- `disabled?: boolean`、`size?: 'small' | 'medium' | 'large'`。
