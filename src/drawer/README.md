# NDrawer

基于微信原生 `<page-container>` 封装的四向抽屉弹层组件。

## 导入

```ts
import NDrawer from 'fuckmp-ui/drawer'
import type { DrawerPlacement, DrawerProps } from 'fuckmp-ui/drawer/types'
```

## 属性、模型与插槽

- `v-model:show`：控制抽屉显隐。
- `placement?: 'right' | 'left' | 'top' | 'bottom'`（默认 `'right'`）。
- `width?: number | string`（左右抽屉宽度，默认 `280`）、`height?: number | string`（上下抽屉高度，默认 `280`）。
- `title?: string`、`closable?: boolean`、`maskClosable?: boolean`、`round?: boolean`。
- 插槽：默认插槽、`#header`、`#footer`。
