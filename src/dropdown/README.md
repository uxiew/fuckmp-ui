# NDropdown 下拉菜单

## 导入

```ts
import NDropdown from 'fuckmp-ui/dropdown'
import type {
  DropdownKey,
  DropdownOption,
  DropdownPlacement,
  DropdownProps,
  DropdownTrigger
} from 'fuckmp-ui/dropdown/types'
```

## 说明与视觉动效

`NDropdown` 对标 Naive UI `n-dropdown`，提供触发器附近的轻量操作菜单（支持 `option`、`group`、`divider` 与 `danger` 危险高亮），区别于底部滑出的全屏 `NActionSheet`。弹出与收起采用 `0.18s` / `0.15s` 双阶段渐隐过渡及 Skyline 兼容透明关闭遮罩。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/dropdown.vue](../../examples/ui-showcase/src/pages/dropdown.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:show` | `boolean` | `false` | 控制下拉菜单显隐 |
| `options` | `DropdownOption[]` | `[]` | 菜单项配置（含 `key`、`label`、`type`、`icon`、`disabled`、`danger`） |
| `placement` | `'bottom' \| 'bottom-start' \| 'bottom-end' \| 'top'` | `'bottom'` | 菜单对齐方位 |
| `trigger` | `'click' \| 'manual'` | `'click'` | 触发方式 |
| `show-arrow` (`showArrow`) | `boolean` | `false` | 是否显示顶部指向菱形箭头 |
| `disabled` | `boolean` | `false` | 是否禁用触发 |
| `width` | `number` | `156` | 菜单面板宽度（`px`） |

## 事件与插槽

- 事件：`@select`（选中项载荷 `{ key: DropdownKey; option: DropdownOption }`）、`@update-show` / `@updateShow`。
- 插槽：默认插槽（包裹下拉触发元素，与 Naive UI `<n-dropdown><n-button /></n-dropdown>` 一致）。

## 小程序适配与未支持 Web 属性

- 因小程序单事件 `detail` 限制，`@select` 载荷合并为 `{ key, option }`；移动端不建议多级悬停子菜单，复杂层级建议改用 `NMenu` 或 `NCascader`。
- 未支持的 Naive UI props：`children`（无限级联悬停子菜单）、`render-label`、`render-icon`、`keyboard`。
