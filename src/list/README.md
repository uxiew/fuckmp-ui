# NList

结构化列表容器组件，配合 `NListItem` 呈现设置项、菜单面板或数据摘要列表。

## 导入

```ts
import NList from 'fuckmp-ui/list'
import type { ListProps } from 'fuckmp-ui/list/types'
```

## 属性与插槽

- `bordered?: boolean`：外框描边与圆角。
- `hoverable?: boolean`、`clickable?: boolean`：统一开启子项按压高亮态。
- `showDivider?: boolean`（默认 `true`）：控制子项底部分割线。
- 插槽：`#header`、默认插槽、`#footer`。
