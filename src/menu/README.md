# NMenu 菜单

## 导入

```ts
import NMenu from 'fuckmp-ui/menu'
import type { MenuMode, MenuOption, MenuProps } from 'fuckmp-ui/menu/types'
```

## 说明与视觉动效

`NMenu` 对标 Naive UI `n-menu`，适合侧边抽屉导航（配合 `NDrawer` / `NLayoutSider`）与顶部横向分类导航。底层采用单层扁平化可见节点列表而非组件自递归，彻底避免小程序递归自定义组件自引用限制；激活态带有 Naive 翠绿背景高亮与 `0.2s` 子菜单箭头 `90deg` 旋转过渡，并支持 `inverted` 深色侧栏主题。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/menu.vue](../../examples/ui-showcase/src/pages/menu.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string` | `''` | 当前选中菜单项 `key` |
| `v-model:expanded-keys` (`v-model:expandedKeys`) | `string[]` | `[]` | 当前展开的子菜单 `key` 数组 |
| `options` | `MenuOption[]` | `[]` | 树形菜单数据（支持 `children`、`icon`、`badge`、`disabled`） |
| `mode` | `'vertical' \| 'horizontal'` | `'vertical'` | 垂直树形或水平导航条模式 |
| `accordion` | `boolean` | `false` | 顶层子菜单是否手风琴互斥展开 |
| `collapsed` | `boolean` | `false` | 是否收起为窄栏图标态（常配 `NLayoutSider`） |
| `indent` | `number` | `18` | 每层子菜单缩进像素 |
| `inverted` | `boolean` | `false` | 是否使用深色反转侧栏配色 |

## 事件与插槽

- 事件：`@select`（选中叶子菜单 `{ key: string; item: MenuOption }`）、`@expand-change` / `@expandChange`（展开集变化 `keys: string[]`）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 扁平化深度保护上限为 4 层，节点开销恒等于当前展开项数。
- 未支持的 Naive UI props：`render-label`、`render-icon`、`render-extra`、`dropdown-props`、`responsive`。
