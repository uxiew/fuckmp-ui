# NLayoutSider 布局侧边栏

## 导入

```ts
import NLayoutSider from 'fuckmp-ui/layout-sider'
import type { LayoutSiderProps } from 'fuckmp-ui/layout-sider/types'
```

## 说明与视觉动效

`NLayoutSider` 对齐 Naive UI `n-layout-sider`，提供 `0.3s` 贝塞尔宽度伸缩过渡与 `26x26` 圆形触发按钮的 `180deg` 箭头旋转动画，并将触发按钮置于侧栏底部内侧防止 Skyline 容器边界裁切。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/layout-sider.vue](../../examples/ui-showcase/src/pages/layout-sider.vue)。

## Props 与 v-model

- `v-model:collapsed`：`boolean`，默认 `false`，是否收起侧边栏。
- `width`：`number`，默认 `168`（展开宽度，单位 `px`）。
- `collapsedWidth`：`number`，默认 `48`（收起宽度，单位 `px`）。
- `bordered`：`boolean`，默认 `true`，是否显示右侧边框。
- `inverted`：`boolean`，默认 `false`，深色反转主题。
- `showTrigger`：`boolean`，默认 `true`，是否显示折叠触发圆钮。
- `showCollapsedContent`：`boolean`，默认 `true`，收起时是否保持内部插槽可见。

## 事件与插槽

- 事件：`collapseChange`（点击折叠触发器时派发，载荷为最新 `boolean`）。
- 插槽：`default` 默认插槽，通常放置 `NMenu` 或侧栏导航列表。

## 小程序适配与未支持 Web 属性

- 宿主声明 `fmp-host-style="display: flex; flex-shrink: 0;"`，在 `NLayout` 横向弹性流中稳定维持精确像素宽度。
- 未支持的 Naive UI props：`showTrigger="bar"` 桌面鼠标悬停竖条模式（统一使用触屏易点的圆形箭头触发器）。
