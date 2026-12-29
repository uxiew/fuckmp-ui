# NSteps

与 `NStep` 配对使用的步骤导航容器，基于静态 `provide` / `inject` 编译为微信原生 `relations`。

## 导入

```ts
import NSteps from 'fuckmp-ui/steps'
import NStep from 'fuckmp-ui/step'
import type { StepsProps, StepsStatus } from 'fuckmp-ui/steps/types'
```

## 属性与模型

- `v-model:current`：当前激活步骤序号（从 `1` 开始，对齐 Naive UI）。
- `status?: 'process' | 'finish' | 'error' | 'wait'`：当前步骤状态，默认 `'process'`。
- `vertical?: boolean`：是否纵向排布，默认 `false`。
- `size?: 'small' | 'medium'`：尺寸，默认 `'medium'`。
