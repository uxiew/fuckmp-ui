# NFloatButtonGroup 悬浮按钮组

## 导入

```ts
import NFloatButtonGroup from 'fuckmp-ui/float-button-group'
import type { FloatButtonGroupProps, FloatGroupPosition, FloatGroupShape } from 'fuckmp-ui/float-button-group/types'
```

## 说明与视觉动效

`NFloatButtonGroup` 对齐 Naive UI `n-float-button-group`，支持平铺堆叠与受控扇出折叠（`expandable`），展开时子按钮列表通过 `translate3d + scale + opacity` 滑出，主按钮同步 `rotate(45deg)` 变为关闭态，全程无需 `pointer-events`。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/float-button-group.vue](../../examples/ui-showcase/src/pages/float-button-group.vue)。

## Props 与 v-model

- `v-model:expanded`：`boolean`，默认 `false`，`expandable` 模式下控制子按钮是否展开。
- `position`：`'relative' | 'fixed'`，默认 `'relative'`。
- `right`：`number`，默认 `24`。
- `bottom`：`number`，默认 `32`。
- `shape`：`'circle' | 'square'`，默认 `'circle'`。
- `expandable`：`boolean`，默认 `false`，是否显示折叠触发主按钮。
- `triggerIcon`：`string`，默认 `'＋'`。

## 事件与插槽

- 事件：`expandChange`（切换展开态时触发，载荷为 `boolean`）。
- 插槽：`default` 默认插槽，承载多个 `NFloatButton`。

## 小程序适配与未支持 Web 属性

- 采用 `max-height + overflow: hidden` 隐藏收起态按钮，避免 Skyline 下透明节点拦截点击。
- 未支持的 Naive UI props：`left` / `top` 悬浮偏移（移动端遵循右下角拇指热区规范，提供 `right` 与 `bottom`）。
