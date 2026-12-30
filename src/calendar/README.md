# NCalendar

交互式月历面板组件，采用 `14.2857%` 百分比 Flex 折行网格（完全不依赖 Skyline 缺失的 `display: grid`）实现 6 周 42 格标准月视图、跨月翻页与一键跳回今天。

## 导入

```ts
import NCalendar from 'fuckmp-ui/calendar'
import type { CalendarProps, CalendarPanelInfo } from 'fuckmp-ui/calendar/types'
```

## 说明与视觉动效

- 对齐 Naive UI 日历色板：选中态为 `#18a058` 实心圆章白字，今日日期带绿色圆点标记，非本月溢出日期呈淡灰 `rgb(194, 198, 206)`，点击跨月日期自动平滑切至目标月份。
- 顶部翻月按钮与日期格均通过原生 `hover-class` 与 `0.2s var(--fmp-ui-bezier)` 提供即时触控反馈。

## Props 与 v-model

- `v-model:value`（`string`，默认 `''`）：当前选中日期（标准 `'YYYY-MM-DD'` 字符串格式）。
- `minDate?: string`（默认 `''`）：允许选中的最早日期（`'YYYY-MM-DD'`）。
- `maxDate?: string`（默认 `''`）：允许选中的最晚日期（`'YYYY-MM-DD'`）。
- `readonly?: boolean`（默认 `false`）：是否为只读浏览模式（仅允许翻月，不修改选中值）。
- `showTodayButton?: boolean`（默认 `true`）：是否在右上角显示“今天”快捷定位按钮。
- `firstDayOfWeek?: 0 | 1`（默认 `1`）：每周起始日（`1` 为周一起始，`0` 为周日起始）。
- `todayText?: string`（默认 `'今天'`）：“今天”快捷按钮文案。

## 事件与插槽

- 事件 `@change`：选中日期变更时触发，参数为 `'YYYY-MM-DD'` 字符串。
- 事件 `@panel-change`：切换年份或月份面板时触发，参数为 `{ year: number, month: number }`。
- 默认插槽：日历网格下方的补充日程列表区。
- 具名插槽 `#header`：顶部导航按钮左侧的补充操作插槽。

## 小程序适配与未支持 Web 属性

- 为避免毫秒时间戳在不同时区下出现跨日偏移，`v-model:value`、`minDate`、`maxDate` 统一采用无时区歧义的 `'YYYY-MM-DD'` 字符串契约（与 `NDatePicker` 保持一致）。
- 未支持的 Naive UI props：`is-date-disabled` 函数属性（小程序跨组件 `properties` 序列化不支持传递回调闭包，请使用 `minDate` / `maxDate`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/calendar.vue)
