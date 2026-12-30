# NCheckboxGroup

复选框组容器组件，通过静态 `provide` / `inject` 编译为微信原生 `relations`，统一管理组内 `NCheckbox` 的选中集合、整组禁用与最少/最多勾选数量约束。

## 导入

```ts
import NCheckboxGroup from 'fuckmp-ui/checkbox-group'
import type { CheckboxGroupContext, CheckboxGroupProps } from 'fuckmp-ui/checkbox-group/types'
```

## 说明与视觉动效

- 容器本身保持无侵入透明布局，可自由搭配 `NSpace` 横向换行或纵向排列子级 `NCheckbox`。
- 当选中数量触达 `max` 上限时，未勾选的子级 `NCheckbox` 会自动进入禁用态并平滑衰减透明度；触达 `min` 下限时，已勾选的子项将自动锁定防止被取消，交互行为与 Naive UI 完全一致。

## Props 与 v-model

- `v-model:value`（`Array<string | number | boolean>`，默认 `[]`）：当前选中的 `NCheckbox` `value` 数组。
- `disabled?: boolean`（默认 `false`）：是否禁用组内全部复选框。
- `min?: number`（默认 `0`，即不限制）：允许保留的最少选中项数量。
- `max?: number`（默认 `0`，即不限制）：允许勾选的最多选中项数量。

## 事件与插槽

- 事件：勾选变更时通过 `v-model:value`（`update:value`）回写最新数组。
- 默认插槽：放置任意数量的 `NCheckbox`（可嵌套在 `NSpace` 等内联布局容器内）。

## 小程序适配与未支持 Web 属性

- 依赖微信原生 `relations`（`ancestor` / `descendant`）自动发现后代 `NCheckbox`，零全局事件总线污染。
- 未支持的 Naive UI props：`default-value`、`theme`、`theme-overrides`（Naive UI 本身亦通过子级 `NCheckbox` 渲染选项而非 `options` prop）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/checkbox-group.vue)
