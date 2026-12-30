# VirtualList 示例

演示 2,000 条长列表仅挂载可视窗口 + `overscan` 缓冲区共 ~11 个 `<view>` 节点，并在 `Math.floor(scrollTop / itemSize)` 跨行变化时才触发最小切片更新。
