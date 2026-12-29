# NListItem

列表单元行组件，可嵌套在 `NList` 中自动继承分割线与点击反馈配置，也可独立渲染为卡片式信息行。

## 导入

```ts
import NListItem from 'fuckmp-ui/list-item'
import type { ListItemProps } from 'fuckmp-ui/list-item/types'
```

## 属性、事件与插槽

- `title?: string`、`description?: string`。
- `clickable?: boolean`、`showArrow?: boolean`、`disabled?: boolean`。
- 事件：`@click`。
- 插槽：`#prefix`、默认插槽、`#suffix`。
