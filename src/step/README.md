# NStep

与 `NSteps` 配对使用的单个步骤节点组件，通过微信原生 `relations` 自动接收父级当前进度、排列方向与尺寸，并在状态切换时呈现平滑色彩流转。

## 导入

```ts
import NStep from 'fuckmp-ui/step'
import type { StepProps } from 'fuckmp-ui/step/types'
```

## 说明与视觉动效

- 对齐 Naive UI 步骤圆章视觉：已完成态（`finish`）为白底绿框绿勾 `✓` 且连接线变绿，进行中（`process`）为实心绿底白字，异常态（`error`）为红底或红框 `×`，等待态（`wait`）为浅灰描边序号。
- **五路色彩同步过渡**：当父级 `v-model:current` 推进或回退时，步骤圆章背景色、边框色、数字/图标色、步骤标题色以及尾随连接线背景色均以 `.25s var(--fmp-ui-bezier)` 同步平滑过渡；开启 `clickable` 时点击还带有按压透明度反馈。

## Props 与 v-model

- `index?: number`（默认 `1`）：当前步骤的序号（从 `1` 开始，用于与父级 `NSteps` 的 `current` 比较自动推导 `finish / process / wait` 状态）。
- `title?: string`（默认 `''`）：步骤主标题。
- `description?: string`（默认 `''`）：步骤标题下方的辅助描述文字。
- `status?: 'process' | 'finish' | 'error' | 'wait'`：显式覆盖当前步骤状态（不传时由父级 `current` 与 `status` 自动推导）。
- `disabled?: boolean`（默认 `false`）：禁用当前步骤的点击跳转。
- `clickable?: boolean`（默认 `false`）：是否允许用户点击该步骤主动切换父级 `NSteps` 的当前进度。
- `last?: boolean`（默认 `false`）：标记为横向或纵向的最后一个步骤（隐藏尾部连接线，并通过 `fmp-host-style-expr` 将宿主设为 `flex: 0 0 auto` 紧凑收尾）。

## 事件与插槽

- 事件 `@click`：`clickable=true` 且非 `disabled` 时点击触发，参数为当前步骤序号 `number`。
- 默认插槽：位于 `description` 下方的自定义补充节点。

## 小程序适配与未支持 Web 属性

- 微信小程序自定义组件默认拥有独立宿主节点，横向 `NSteps` 中请为最后一个 `<NStep>` 显式加上 `last` 属性，编译器会自动在宿主节点生成紧凑 Flex 样式避免尾部留白。
- 未支持的 Naive UI props：`internal-index`（请使用公开 `index` prop）、`theme`、`theme-overrides`（暂不提供 `#icon` 插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/step.vue)
