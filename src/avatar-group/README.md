# NAvatarGroup 头像组

## 导入

```ts
import NAvatarGroup from 'fuckmp-ui/avatar-group'
import type {
  AvatarGroupOption,
  AvatarGroupProps,
  AvatarGroupSize
} from 'fuckmp-ui/avatar-group/types'
```

## 说明与视觉动效

`NAvatarGroup` 对标 Naive UI `n-avatar-group`，将多位协作者头像以 `2px` 白色描边和 `-10px` 负边距紧凑叠合，超出 `max` 部分自动汇聚为 `+N` 徽标；开启 `expandOnTap` 后点击头像组以 `0.24s` `cubic-bezier(0.4, 0, 0.2, 1)` 展开为 `4px` 独立间距。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/avatar-group.vue](../../examples/ui-showcase/src/pages/avatar-group.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `AvatarGroupOption[]` | `[]` | 头像数据列表（含 `key`、`name`、`src`、`text`、`background`） |
| `max` | `number` | `4` | 最多单独展示个数，多余聚合为 `+N` |
| `size` | `'small' \| 'medium' \| 'large' \| number` | `'medium'` | 统一头像边长（或像素数值） |
| `round` | `boolean` | `true` | 是否圆形裁剪 |
| `expand-on-tap` (`expandOnTap`) | `boolean` | `true` | 点击时是否切换叠合/展开动效 |

## 事件与插槽

- 事件：`@item-click` / `@itemClick`（点击单个头像载荷 `option: AvatarGroupOption`）、`@rest-click` / `@restClick`（点击 `+N` 徽标载荷 `restCount: number`）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 因小程序自定义组件宿主节点隔断跨组件 `:not(:first-child)` 负边距，统一使用 `options` 数组在单容器内直接编排，兼容 Skyline 与 WebView。
- 未支持的 Naive UI props：`vertical`、`max-style`（改由主题表面变量统一控制）。
