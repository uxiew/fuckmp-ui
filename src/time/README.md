# NTime 时间

## 导入

```ts
import NTime from 'fuckmp-ui/time'
import type { TimeDisplayType, TimeProps } from 'fuckmp-ui/time/types'
```

## 说明与视觉动效

`NTime` 对标 Naive UI `n-time`，内置纯算术格里高利历转换器（Howard Hinnant civil-from-days 算法），无需打包庞大的 `date-fns` 即可精准渲染绝对日期时间与中文相对时间（如 `1 小时前`），并默认采用 `tabular-nums` 等宽数字排版。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/time.vue](../../examples/ui-showcase/src/pages/time.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `time` | `number \| string` | `0` | 目标时间戳或日期字符串 |
| `to` | `number \| string` | `0` | `type="relative"` 的参照基准时间（不传取当前时刻） |
| `type` | `'datetime' \| 'date' \| 'relative'` | `'datetime'` | 输出模式 |
| `format` | `string` | `''` | 自定义格式串（支持 `yyyy`、`MM`、`dd`、`HH`、`mm`、`ss`） |
| `unix` | `boolean` | `false` | `time` / `to` 是否为秒级 Unix 时间戳 |
| `utc-offset` (`utcOffset`) | `number` | `8` | 相对 UTC 的时区小时偏移（默认东八区 `8`） |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 采用数值 `utcOffset` 替代依赖 `Intl.DateTimeFormat` IANA 时区数据库的 `time-zone` 字符串，确保低端机型与跨时区快照测试 100% 确定一致。
- 未支持的 Naive UI props：`time-zone`（IANA 字符串名，改由 `utc-offset` 表达）。
