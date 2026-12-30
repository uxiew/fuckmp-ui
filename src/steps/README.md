# NSteps

步骤条总控容器组件，基于静态 `provide` / `inject` 编译为微信原生 `relations`，驱动子级 `NStep` 完成横向或纵向流程引导。

## 导入

```ts
import NSteps from 'fuckmp-ui/steps'
import NStep from 'fuckmp-ui/step'
import type { StepsContext, StepsProps, StepsSize, StepsStatus } from 'fuckmp-ui/steps/types'
```

## 说明与视觉动效

- 支持横向等分连接线排布与纵向时间轴式排布，提供 `medium`（`26px` 圆章）与 `small`（`20px` 紧凑圆章）两档尺寸。
- 容器通过原生 `relations` 实时向所有子级 `NStep` 广播 `current`、`status`、`vertical` 与 `size`，驱动各步骤圆章与连接线平滑变色过渡。

## Props 与 v-model

- `v-model:current`（`number`，默认 `1`）：当前所处步骤序号（从 `1` 开始，与 Naive UI 保持一致）。
- `status?: 'process' | 'finish' | 'error' | 'wait'`（默认 `'process'`）：当前激活步骤（`index === current`）呈现的状态语义。
- `vertical?: boolean`（默认 `false`）：是否切换为纵向步骤条布局。
- `size?: 'small' | 'medium'`（默认 `'medium'`）：统一步骤圆章与字号尺寸。

## 事件与插槽

- 事件 `@change`：用户点击开启了 `clickable` 的子步骤导致 `current` 变更时触发，参数为新步骤序号 `number`。
- 默认插槽：按顺序放置若干 `NStep` 组件。

## 小程序适配与未支持 Web 属性

- 子级 `NStep` 需显式传入 `:index="1"`、`:index="2"` 等 1 基序号并给末项标记 `last`，确保在静态编译与动态条件步骤下均具备确定性的宿主布局样式。
- 未支持的 Naive UI props：`theme`、`theme-overrides`（不提供 `#finish-icon` 与 `#error-icon` 容器级图标插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/steps.vue)
