# NStep

`NSteps` 的子步骤节点，自动通过原生 `relations` 注入父级当前步骤进度、方向与尺寸。

## 导入

```ts
import NStep from 'fuckmp-ui/step'
import type { StepProps } from 'fuckmp-ui/step/types'
```

## 属性与事件

- `index?: number`：步骤序号（从 `1` 开始）。
- `title?: string`、`description?: string`：步骤主标题与描述。
- `status?: 'process' | 'finish' | 'error' | 'wait'`：覆盖父级自动推导的状态。
- `clickable?: boolean`、`disabled?: boolean`、`last?: boolean`（末项隐藏连接线并以 `flex: 0 0 auto` 收尾）。
