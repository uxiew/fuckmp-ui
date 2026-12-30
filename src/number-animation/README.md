# NNumberAnimation

与 Naive UI 同源五次缓出曲线（`1 - (1 - t)^5`）的数值滚动动画组件，支持千分位分隔、指定小数精度、`defineExpose({ play })` 手动重播及卸载期自动清理定时器。

## 导入

```ts
import NNumberAnimation from 'fuckmp-ui/number-animation'
import type { NumberAnimationProps } from 'fuckmp-ui/number-animation/types'
```

## 说明与视觉动效

- **Naive UI 五次缓出节奏**：起跳迅速、收尾轻柔停靠，并以 `24ms` 节流帧步进控制每秒 `setData` 频次，兼顾顺滑肉眼观感与小程序逻辑层跨线程开销。
- 内置纯确定性千分位分组算法（不依赖不同基础库表现不一的 `Intl.NumberFormat`），并在 `onUnmounted` 时自动清除定时器杜绝后台泄漏。

## Props 与 v-model

- `from?: number`（默认 `0`）：动画起始数值。
- `to?: number`（默认 `0`）：动画目标数值（更新时自动触发新一轮平滑过渡）。
- `duration?: number`（默认 `1200`）：动画持续总时长（单位 `ms`）。
- `precision?: number`（默认 `0`）：保留的小数位数（`0 ~ 10`）。
- `showSeparator?: boolean`（默认 `false`）：是否格式化显示千分位分隔符。
- `active?: boolean`（默认 `true`）：是否激活播放动画（设为 `false` 时直接静态显示 `to`，切为 `true` 时开始播放）。
- `localeSeparator?: string`（默认 `','`）：千分位分隔字符。

## 事件与插槽

- 事件 `@finish`：数值动画到达目标值 `to` 时触发。

## 小程序适配与未支持 Web 属性

- 小程序逻辑层无全局 `window.requestAnimationFrame`，组件采用 `Date.now()` 时间戳对齐的 `24ms` 受控 `setTimeout` 驱动，既防止掉帧累积又控制在微信体验评分 `setData` 预算内。
- 未支持的 Naive UI props：`locale`（已由确定性 `localeSeparator` 替代以消除跨端 `Intl` 差异）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/number-animation.vue)
