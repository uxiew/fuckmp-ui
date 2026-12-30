# NRadioGroup

单选框组容器组件，基于静态 `provide` / `inject` 编译为微信原生 `relations`，统一协调组内 `NRadio` 的互斥选中值与整组禁用态。

## 导入

```ts
import NRadioGroup from 'fuckmp-ui/radio-group'
import NRadio from 'fuckmp-ui/radio'
import type { RadioGroupContext, RadioGroupProps } from 'fuckmp-ui/radio-group/types'
```

## 说明与视觉动效

- 容器本身零视觉装饰，推荐搭配内联 `NSpace` 自由控制单选项横向或纵向间距；切换选项时新旧 `NRadio` 同步执行圆点缩放过渡。

## Props 与 v-model

- `v-model:value`（`string | number | boolean | null`，默认 `null`）：当前选中单选项的 `value`。
- `disabled?: boolean`（默认 `false`）：是否统一禁用组内全部 `NRadio`。

## 事件与插槽

- 事件：用户点选组内未禁用的 `NRadio` 时通过 `v-model:value`（`update:value`）回写最新值。
- 默认插槽：放置若干 `NRadio` 子组件。

## 小程序适配与未支持 Web 属性

- 采用微信原生 `relations` 自动发现后代 `NRadio`，在列表重渲染或条件分支切换时自动完成链接与解绑。
- 未支持的 Naive UI props：`default-value`、`name`、`size`（请在 `NRadio` 上声明）、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/radio-group.vue)
