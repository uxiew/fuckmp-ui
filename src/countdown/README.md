# NCountdown 倒计时

## 导入

```ts
import NCountdown from 'fuckmp-ui/countdown'
import type { CountdownPrecision, CountdownProps } from 'fuckmp-ui/countdown/types'
```

## 说明与视觉动效

`NCountdown` 对标 Naive UI `n-countdown`，使用 `tabular-nums` 等宽数字排版防止跳秒抖动，并通过墙钟截止时间戳（`endAt - Date.now()`）计算剩余毫秒数，确保小程序切入后台挂起再回到前台后立即校准至真实剩余时间、零累积漂移。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/countdown.vue](../../examples/ui-showcase/src/pages/countdown.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `duration` | `number` | `60000` | 总倒计时毫秒时长 |
| `active` | `boolean` | `true` | 是否处于计时运行态（`false` 即暂停） |
| `precision` | `0 \| 1 \| 2 \| 3` | `0` | 小数秒显示位数 |
| `show-days` (`showDays`) | `boolean` | `false` | 超过 24 小时是否拆分出天数前缀 |

## 事件与插槽

- 事件：`@finish`（倒计时归零时触发）。
- 插槽：无插槽（暴露实例方法 `reset()` 重置回初始 `duration`）。

## 小程序适配与未支持 Web 属性

- 采用单调序号 `timerSeq` 驱动自适应步长（秒级 `250ms`、毫秒级 `80ms`），杜绝高频 `16ms` 跨线程 `setData` 挤占信道。
- 未支持的 Naive UI props：`render`（自定义帧渲染函数）。
