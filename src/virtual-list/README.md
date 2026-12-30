# NVirtualList 虚拟列表

## 导入

```ts
import NVirtualList from 'fuckmp-ui/virtual-list'
import type { VirtualListItem, VirtualListProps } from 'fuckmp-ui/virtual-list/types'
```

## 说明与视觉动效

`NVirtualList` 对标 Naive UI `n-virtual-list`，专为小程序千级/万级大列表场景打造。通过总高占位层（`items.length * itemSize`）+ `translateY` 视口切片层，无论数据源是 2,000 条还是 10,000 条，页面真实 WXML 节点恒定维持在 `ceil(height / itemSize) + 2 * overscan`（约 11 个行节点），并且仅在滚动越过行边界时才触发 `setData`，严守微信体验评分 `setData <= 20 次/秒` 与单次序列化体积红线。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/virtual-list.vue](../../examples/ui-showcase/src/pages/virtual-list.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `VirtualListItem[]` | `[]` | 全量数据数组（含唯一 `key`、`label`、`description`、`extra`） |
| `item-size` (`itemSize`) | `number` | `48` | 固定单行像素高度（`px`） |
| `height` | `number` | `240` | 虚拟列表可视窗口高度（`px`） |
| `overscan` | `number` | `3` | 上下各预渲染的缓冲行数，防止快速惯性滑动白屏 |

## 事件与插槽

- 事件：`@item-click` / `@itemClick`（点击某行触发 `{ index: number; item: VirtualListItem }`）、`@scroll`（滚动偏移 `scrollTop: number`）。
- 插槽：无插槽（小程序不支持跨自定义组件作用域插槽动态行模板）。

## 小程序适配与未支持 Web 属性

- 因小程序跨组件插槽无法向父级回传逐行作用域对象 `item`，统一通过类型化结构数组 `items` 渲染。
- 未支持的 Naive UI props：`item-resizable`（动态不规则行高实时重测会引发高频跨线程 `SelectorQuery` 抖动，强制固定 `itemSize` 保 60fps）。
