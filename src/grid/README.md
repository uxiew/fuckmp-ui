# NGrid

编译期零实例内联（`fmp-mode="inline"`）多列栅格容器，采用 WebView 与 Skyline 双引擎兼容的 `display: flex; flex-wrap: wrap` 负边距补偿方案，彻底规避 Skyline 不支持 `display: grid` 的限制。

## 导入

```ts
import NGrid from 'fuckmp-ui/grid'
import type { GridProps } from 'fuckmp-ui/grid/types'
```

## 说明与视觉动效

- 编译期直接在父模板原地展开为单层 `<view class="fmp-ui-grid">`，不产生自定义组件宿主节点，确保内部 `<NGi>` 子项作为直接 Flex 子元素精准按百分比列宽排布。
- 通过左右负半间距配合 `<NGi>` 的 `box-sizing: border-box` 内边距，保证任意 `xGap > 0` 时两列 `50% + 50%` 严格同行对齐而不因 `column-gap` 溢出折行。

## Props 与 v-model

- `cols?: number`（默认 `24`）：栅格总列数约定（与子项 `NGi` 的 `cols` 配合使用）。
- `xGap?: number`（默认 `0`）：列与列之间的水平间距（单位 `px`）。
- `yGap?: number`（默认 `0`）：行与行之间的垂直间距（单位 `px`）。
- `collapsed?: boolean`（默认 `false`）：是否为容器添加折叠态修饰类名 `fmp-ui-grid--collapsed`。

## 事件与插槽

- 默认插槽：放置 `<NGi>` 栅格项或百分比宽度的子视图节点。

## 小程序适配与未支持 Web 属性

- 由于微信小程序 Skyline 渲染引擎不支持 CSS Grid（`display: grid`），且 `fmp-mode="inline"` 无运行时实例，若自定义了非 `24` 列（如 `12` 列）或设置了 `xGap`，请同步传给子项 `<NGi :cols="12" :x-gap="12">`。
- 未支持的 Naive UI props：`responsive`、`item-responsive`、`collapsed-rows`、`layout-shift-disabled`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/grid.vue)
