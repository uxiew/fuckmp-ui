# NActionSheet

基于微信原生 `<page-container position="bottom" round>` 实现的底部动作菜单组件（对标 Naive UI `NDropdown` 移动端交互形态）。

## 导入

```ts
import NActionSheet from 'fuckmp-ui/action-sheet'
import type { ActionSheetOption, ActionSheetProps } from 'fuckmp-ui/action-sheet/types'
```

## 属性与模型

- `v-model:show`：受控显隐。
- `title?: string`、`description?: string`：顶部标题与辅助说明。
- `options?: ActionSheetOption[]`：动作列表（`{ key, label, description?, type?, disabled? }`）。
- `cancelText?: string`、`showCancel?: boolean`、`closeOnSelect?: boolean`、`maskClosable?: boolean`。
