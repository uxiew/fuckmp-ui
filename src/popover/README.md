# NPopover

轻量气泡弹出信息组件，同时覆盖 Naive UI 的亮色 `NPopover`（白底描边带标题卡片）与暗色 `NTooltip`（`theme="dark"` 深灰反色文字气泡）两种形态。

## 导入

```ts
import NPopover from 'fuckmp-ui/popover'
import type { PopoverProps, PopoverPlacement, PopoverTheme } from 'fuckmp-ui/popover/types'
```

## 说明与视觉动效

- **双主题合一**：`theme="light"` 呈现 `#ffffff` 白底、`1px` 柔灰边线与单层轻阴影；`theme="dark"` 呈现 Naive UI `NTooltip` 标志性的 `rgba(38, 38, 42, 0.94)` 反色浮层与菱形小箭头。
- **两阶段进出场渐隐**：展开时触发 `0.18s` 渐显关键帧（`both`），收起时先执行 `150ms` `closing` 淡出关键帧再卸载节点，并在组件卸载期自动回收定时器。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控气泡显隐状态。
- `title?: string`（默认 `''`）：气泡顶部加粗标题文案。
- `content?: string`（默认 `''`）：气泡正文文案。
- `placement?: 'top' | 'bottom' | 'left' | 'right'`（默认 `'top'`）：气泡相对触发器的弹出方位。
- `theme?: 'light' | 'dark'`（默认 `'light'`）：气泡配色模式（`'dark'` 即等价于 Naive UI 的 `NTooltip`）。
- `trigger?: 'click' | 'manual'`（默认 `'click'`）：触发机制（点击触发器自动切换，或仅由外部 `v-model:show` 手动控制）。
- `showArrow?: boolean`（默认 `true`）：是否渲染指向触发器的菱形指示箭头。
- `disabled?: boolean`（默认 `false`）：是否禁用点击弹出。
- `width?: string`（默认 `''`）：显式指定气泡面板宽度（如 `'200px'`）。

## 事件与插槽

- 事件 `@update-show`：点击触发器切换显隐时触发，参数为 `boolean`。
- 默认插槽：自定义气泡正文内容。
- 具名插槽 `#trigger`：包裹用于触发气泡的按钮、图标或文字节点。
- 具名插槽 `#header`：当传入 `title` 时补充标题区内容。
- 具名插槽 `#footer`：气泡底部的补充操作按钮区。

## 小程序适配与未支持 Web 属性

- 小程序触屏设备无鼠标 `hover` 事件，因此触发方式收敛为移动端可靠的 `click` 与 `manual`；复杂长表单或跨溢出裁剪场景请优先使用基于 `<page-container>` 的 `NModal` 或 `NDrawer`。
- 未支持的 Naive UI props：`to`、`flip`、`shift`、`overlap`、`keep-alive-on-hover`、`delay`、`duration`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/popover.vue)
