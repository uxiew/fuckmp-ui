# NCascader

基于微信原生 `<page-container position="bottom" round>` 的多层级联选择器。

## 导入

```ts
import NCascader from 'fuckmp-ui/cascader'
import type { CascaderOption, CascaderProps } from 'fuckmp-ui/cascader/types'
```

## 属性与模型

- `v-model:value`：选中的叶子节点值（`string | number | null`）。
- `v-model:show`：受控底部弹层显隐。
- `options?: CascaderOption[]`：树形选项（`{ label, value, disabled?, children? }`）。
- `checkStrategy?: 'all' | 'child'`：展示完整路径还是仅展示末级节点，默认 `'all'`。
- `separator?: string`：路径分隔符，默认 `' / '`。
- `clearable?: boolean`、`disabled?: boolean`、`size?: 'small' | 'medium' | 'large'`、`status?: 'success' | 'warning' | 'error'`。
