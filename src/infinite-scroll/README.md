# NInfiniteScroll 无限滚动

## 导入

```ts
import NInfiniteScroll from 'fuckmp-ui/infinite-scroll'
import type { InfiniteScrollProps } from 'fuckmp-ui/infinite-scroll/types'
```

## 说明与视觉动效

`NInfiniteScroll` 对标 Naive UI `n-infinite-scroll`，封装微信原生 `<scroll-view scroll-y>` 触底事件并内置 `loading || finished` 互斥锁，杜绝快速惯性滑动期间重复发射 `@load` 请求；底部加载态采用 Skyline 兼容的同色边框半圆裁剪加载环。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/infinite-scroll.vue](../../examples/ui-showcase/src/pages/infinite-scroll.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `distance` | `number` | `32` | 距底部多少像素触发 `@load`（映射 `lower-threshold`） |
| `height` | `number` | `220` | 滚动视口高度（`px`） |
| `loading` | `boolean` | `false` | 当前是否正在请求下一页（为 `true` 时锁定重入并展示加载环） |
| `finished` | `boolean` | `false` | 数据是否已全部加载完毕 |
| `loading-text` (`loadingText`) | `string` | `'正在加载更多...'` | 加载中提示文案 |
| `finished-text` (`finishedText`) | `string` | `'已加载全部内容'` | 到底部结束提示文案 |

## 事件与插槽

- 事件：`@load`（触底且未处于 `loading` / `finished` 时触发）。
- 插槽：默认插槽（滚动列表内容）。

## 小程序适配与未支持 Web 属性

- 超长列表（`> 500` 条）建议改用固定行高窗口化裁剪的 `NVirtualList`，以将页面 WXML 节点控制在个位数。
- 未支持的 Naive UI props：`scrollbar-props`。
