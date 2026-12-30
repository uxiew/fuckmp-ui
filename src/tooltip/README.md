# NTooltip 文字提示

## 导入

```ts
import NTooltip from 'fuckmp-ui/tooltip'
import type { TooltipPlacement, TooltipProps, TooltipTrigger } from 'fuckmp-ui/tooltip/types'
```

## 说明与视觉动效

`NTooltip` 对标 Naive UI `n-tooltip`，提供深灰高对比度（`rgba(38, 38, 42, 0.94)`）紧凑文字提示浮层与菱形指向箭头，具备 `0.16s` 渐显、`0.14s` 双阶段渐隐退场、Skyline 兼容外部点击透明遮罩与可选 `duration` 延时自动关闭。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/tooltip.vue](../../examples/ui-showcase/src/pages/tooltip.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:show` | `boolean` | `false` | 控制提示气泡显隐 |
| `content` | `string` | `''` | 提示纯文本内容 |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 气泡弹出方位 |
| `trigger` | `'click' \| 'manual'` | `'click'` | 触发方式（移动端以点击映射 Web `hover`） |
| `show-arrow` (`showArrow`) | `boolean` | `true` | 是否显示指向箭头 |
| `disabled` | `boolean` | `false` | 是否禁用触发 |
| `max-width` (`maxWidth`) | `number` | `240` | 最大气泡宽度（`px`） |
| `duration` | `number` | `0` | 自动收起毫秒数（`<= 0` 不自动收起） |

## 事件与插槽

- 事件：`@update-show` / `@updateShow`（显隐状态切换 `visible: boolean`）。
- 插槽：`#trigger`（触发锚点元素）、默认插槽（自定义气泡富文本结构）。

## 小程序适配与未支持 Web 属性

- 触屏环境无鼠标悬停（`hover`），默认以点击触发 + 点击外部透明遮罩或 `duration` 定时收起替代。
- 未支持的 Naive UI props：`delay`、`keep-alive-on-hover`、`to`、`flip`、`overlap`。
