# NDynamicInput 动态录入

## 导入

```ts
import NDynamicInput from 'fuckmp-ui/dynamic-input'
import type {
  DynamicInputItem,
  DynamicInputPair,
  DynamicInputPreset,
  DynamicInputProps
} from 'fuckmp-ui/dynamic-input/types'
```

## 说明与视觉动效

`NDynamicInput` 对标 Naive UI `n-dynamic-input`，支持动态增删单列输入框（`preset="input"`）与键值对（`preset="pair"`），内置空列表虚线创建按钮、圆形 `−` / `+` / `↑` / `↓` 操作按钮与 `0.18s` 行滑入过渡。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/dynamic-input.vue](../../examples/ui-showcase/src/pages/dynamic-input.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `Array<string \| DynamicInputPair>` | `[]` | 当前动态列表数据 |
| `preset` | `'input' \| 'pair'` | `'input'` | 预设形态（单输入框或双列键值对） |
| `min` | `number` | `0` | 最少保留行数 |
| `max` | `number` | `0` | 最多允许行数（`<= 0` 不限制） |
| `placeholder` | `string` | `'请输入'` | 单列模式占位文案 |
| `key-placeholder` (`keyPlaceholder`) | `string` | `'键名'` | 键值对模式左列占位文案 |
| `value-placeholder` (`valuePlaceholder`) | `string` | `'键值'` | 键值对模式右列占位文案 |
| `show-sort-button` (`showSortButton`) | `boolean` | `false` | 是否展示上下移动按钮 |
| `disabled` | `boolean` | `false` | 是否禁用全部操作 |
| `create-button-text` (`createButtonText`) | `string` | `'+ 添加一项'` | 列表为空时的创建按钮文案 |

## 事件与插槽

- 事件：`@create`（新增行下标 `index: number`）、`@remove`（移除行下标 `index: number`）、`@move`（排序移动 `{ from: number; to: number }`）、`@update-value` / `@updateValue`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 小程序无原生跨组件作用域插槽表单项回填，使用 `preset="input" | "pair"` 覆盖高频动态数组表单。
- 未支持的 Naive UI props：`on-create`（自定义工厂函数）、`item-style`、`create-button-props`。
