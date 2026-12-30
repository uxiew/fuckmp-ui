# NLayoutContent 布局内容区

## 导入

```ts
import NLayoutContent from 'fuckmp-ui/layout-content'
import type { LayoutContentProps } from 'fuckmp-ui/layout-content/types'
```

## 说明与视觉动效

`NLayoutContent` 对齐 Naive UI `n-layout-content`，编译期内联为 `flex: 1; min-width: 0;` 的主内容容器。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/layout-content.vue](../../examples/ui-showcase/src/pages/layout-content.vue)。

## Props 与 v-model

- `embedded`：`boolean`，默认 `false`，是否开启嵌入式浅灰背景。

## 事件与插槽

- 插槽：`default` 默认插槽。

## 小程序适配与未支持 Web 属性

- 零组件实例开销，默认带 `min-width: 0` 防止 Flex 子项长文本撑破同行侧边栏。
- 未支持的 Naive UI props：`nativeScrollbar`、`scrollbarProps`（可按需嵌套 `NScrollbar`）。
