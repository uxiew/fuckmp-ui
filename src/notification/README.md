# NNotification 通知

## 导入

```ts
import NNotification from 'fuckmp-ui/notification'
import { useNotification } from 'fuckmp-ui/notification/composable'
import type {
  NotificationOpenOptions,
  NotificationPlacement,
  NotificationProps,
  NotificationType
} from 'fuckmp-ui/notification/types'
```

## 说明与视觉动效

`NNotification` 对标 Naive UI `n-notification` 与 `useNotification()`，适合承载带标题（`title`）、副描述（`description`）、详情（`content`）与角标元数据（`meta`）的多层级通知卡片。悬浮态具备 `0.24s` 滑入放大入场与 `0.2s` 双阶段退场过渡，自动避让系统状态栏与胶囊导航栏高度。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/notification.vue](../../examples/ui-showcase/src/pages/notification.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:show` | `boolean` | `false` | 控制悬浮通知显隐 |
| `type` | `'default' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'` | 语义状态圆章类型 |
| `title` | `string` | `''` | 主标题 |
| `description` | `string` | `''` | 标题下辅助副标题 |
| `content` | `string` | `''` | 通知主体文案 |
| `meta` | `string` | `''` | 底部时间或来源备注 |
| `closable` | `boolean` | `true` | 是否显示关闭按钮 |
| `placement` | `'top' \| 'top-right' \| 'bottom'` | `'top'` | 悬浮停靠位置 |
| `safe-area-inset-top` (`safeAreaInsetTop`) | `boolean` | `true` | 是否避让小程序顶部状态栏 |
| `top-offset` (`topOffset`) | `number` | `12` | 额外上下偏移像素 |
| `inline` | `boolean` | `false` | 是否以内联卡片直接渲染在流内 |

## 事件与插槽

- 事件：`@close`（点击关闭按钮时触发）。
- 插槽：`#header`（扩展头部标题区）、默认插槽（自定义主体）、`#footer`（底部自定义操作区）。

## 小程序适配与未支持 Web 属性

- `useNotification(defaultDuration)` 采用单调递增序号 `notifySeq` 管理自动消失定时器，快速连击不会误关新通知，也不向 `Component.data` 写入循环引用句柄。
- 未支持的 Naive UI props：`keep-alive-on-hover`、`max`（多条堆叠容器）、`scrollable`、`to`。
