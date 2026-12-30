# NModal

基于微信原生 `<page-container>` 构建的受控模态框组件与 `useModal()` 编译期静态组合式函数，覆盖 Naive UI `dialog` 与 `card` 两大预设。

## 导入

```ts
import NModal from 'fuckmp-ui/modal'
import { useModal } from 'fuckmp-ui/modal/composable'
import type { ModalOpenOptions, ModalPosition, ModalPreset, ModalProps, ModalType } from 'fuckmp-ui/modal/types'
```

## 说明与视觉动效

- 支持 `preset="dialog"`（带语义状态圆章图标与确认/取消按钮）与 `preset="card"`（内容卡片弹窗），并通过 `useSlots()` 编译期静态插槽检测自动消除未传 `#footer` / `#action` / `positiveText` 时的空余边距。
- **`useModal()` 编译期静态展开**：对标 Naive UI `useModal().create(options)` 与 `destroyAll()`，在页面或组件 `<script setup>` 顶层调用后由 `fuckmp` 静态展开并绑定页面 `<NModal>` 宿主，零额外运行时实例。
- **`fadeInScaleUp` 缩放淡入与加载态**：`position="center"` 时面板执行 `@keyframes fmp-ui-modal-zoom-in` 弹性入场；`loading` 开启时主按钮内置 Skyline 安全双圆裁剪旋转环。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控控制模态框显隐。
- `preset?: 'dialog' | 'card'`（默认 `'dialog'`）：模态框预设布局形态。
- `type?: 'default' | 'info' | 'success' | 'warning' | 'error'`（默认 `'default'`）：状态圆章与主按钮色调。
- `title?: string`（默认 `''`）：模态框标题。
- `content?: string`（默认 `''`）：模态框纯文本正文。
- `closable?: boolean`（默认 `true`）：是否展示右上角关闭按钮。
- `maskClosable?: boolean`（默认 `true`）：点击遮罩区域是否关闭模态框。
- `bordered?: boolean`（默认 `false`）：是否显示 `1px` 边框线。
- `loading?: boolean`（默认 `false`）：确认按钮加载中状态。
- `positiveText?: string`（默认 `''`）：主确认按钮文本。
- `negativeText?: string`（默认 `''`）：次取消按钮文本。
- `position?: 'center' | 'bottom' | 'top' | 'right'`（默认 `'center'`）：弹层停靠位置。
- `round?: boolean`（默认 `true`）：边缘停靠模式下是否启用原生圆角面板。

## 事件与插槽

- 事件 `@positive-click`（`positiveClick`）：非 `loading` 状态下点击确认按钮时触发。
- 事件 `@negative-click`（`negativeClick`）：点击取消按钮时触发。
- 事件 `@close`：点击右上角关闭按钮时触发。
- 事件 `@mask-click`（`maskClick`）：点击半透明遮罩时触发。
- 事件 `@after-leave`（`afterLeave`）：原生 `<page-container>` 退场动画结束时触发。
- 默认插槽：自定义弹窗主体内容。
- 插槽 `#header`：自定义头部标题区内容。
- 插槽 `#footer`：位于正文下方、操作按钮区上方的页脚附加区。
- 插槽 `#action`：自定义底部按钮操作区。

## 小程序适配与未支持 Web 属性

- 受微信小程序原生限制，同一页面同一时刻仅建议激活一个可见 `<page-container>` 实例。
- 未支持的 Naive UI props：`to`、`teleport`、`trap-focus`、`auto-focus`、`close-on-esc`、`block-scroll`、`display-directive`、`transform-origin`、`segmented`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/modal.vue)
