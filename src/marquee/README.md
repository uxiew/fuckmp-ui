# NMarquee 跑马灯

## 导入

```ts
import NMarquee from 'fuckmp-ui/marquee'
import type { MarqueeProps } from 'fuckmp-ui/marquee/types'
```

## 说明与视觉动效

`NMarquee` 对标 Naive UI `n-marquee`，采用首尾镜像双轨道 + CSS `translate3d(-100%, 0, 0)` 线性无限动画，由渲染线程合成器独立驱动（逻辑层 **0 次/秒** `setData`），并支持点击通过 `animation-play-state: paused` 瞬时驻停。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/marquee.vue](../../examples/ui-showcase/src/pages/marquee.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 滚动公告纯文本 |
| `speed` | `number` | `14` | 单轮滚动周期秒数（数值越小越快） |
| `paused` | `boolean` | `false` | 受控暂停状态 |
| `pause-on-tap` (`pauseOnTap`) | `boolean` | `true` | 点击时是否切换暂停与继续 |
| `gap` | `number` | `36` | 首尾两轮内容间距（`px`） |

## 事件与插槽

- 事件：`@pause-change` / `@pauseChange`（点击切换暂停状态 `paused: boolean`）。
- 插槽：默认插槽（自定义富文本或标签跑马灯内容）。

## 小程序适配与未支持 Web 属性

- 针对移动端触屏交互，以 `pauseOnTap` 点击驻停映射 Web 端的鼠标移入暂停。
- 未支持的 Naive UI props：`auto-fill`（已内置双轨首尾填充）。
