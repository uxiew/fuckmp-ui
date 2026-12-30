# NCollapseTransition 折叠过渡

## 导入

```ts
import NCollapseTransition from 'fuckmp-ui/collapse-transition'
import type { CollapseTransitionProps } from 'fuckmp-ui/collapse-transition/types'
```

## 说明与视觉动效

`NCollapseTransition` 对标 Naive UI `n-collapse-transition`，可将任意表单高级筛选区或详情面板包裹为平滑高度折叠容器。由于微信小程序 Skyline（`glass-easel`）不支持 Web 常见的 `grid-template-rows: 0fr -> 1fr` 动画，本组件通过 `useTemplateRef` 采集真实高度，并以 Naive 标准曲线 `cubic-bezier(0.4, 0, 0.2, 1)` 同步驱动 `max-height` 与 `opacity`。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/collapse-transition.vue](../../examples/ui-showcase/src/pages/collapse-transition.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `show` | `boolean` | `true` | 是否展开显示内部插槽内容 |
| `duration` | `number` | `240` | 展开与收起动画时长（`ms`） |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：默认插槽（需赋予折叠过渡的任意业务视图）。

## 小程序适配与未支持 Web 属性

- 内容保持常驻挂载以支持双向高度收拢动画，适合中等体量面板；重型列表请结合条件渲染按需挂载。
- 未支持的 Naive UI props：`appear`（首次挂载入场动画）。
