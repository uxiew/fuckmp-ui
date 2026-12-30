# NModal

基于微信原生 `<page-container>` 构建的受控模态框组件，无需浏览器 `Teleport` 即可原生获得层级置顶、物理返回手势拦截与双引擎弹层渲染，覆盖 Naive UI `dialog` 与 `card` 两大预设。

## 导入

```ts
import NModal from 'fuckmp-ui/modal'
import type { ModalPosition, ModalPreset, ModalProps, ModalType } from 'fuckmp-ui/modal/types'
```

## 说明与视觉动效

- 支持 `preset="dialog"`（带语义状态圆章图标与确认/取消操作按钮的对话框）和 `preset="card"`（内容卡片弹窗），语义配色、边框与按钮主色对齐 Naive UI。
- **`fadeInScaleUp` 缩放淡入动效**：外层 `<page-container :duration="240">` 驱动半透明遮罩渐变（底部/顶部/右侧模式同步驱动原生抽屉滑入）；当 `position="center"` 时，中心面板执行 `@keyframes fmp-ui-modal-zoom-in`（`scale(0.92) -> scale(1)`，`opacity 0 -> 1`，`.22s var(--fmp-ui-bezier-ease-out)`），还原 Naive UI 模态框标志性的轻盈弹性入场。
- **异步防重加载态**：开启 `loading` 时确认按钮内置 Skyline 安全双圆裁剪白环旋转动画，并自动阻断重复点击。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控控制模态框显隐。
- `preset?: 'dialog' | 'card'`（默认 `'dialog'`）：模态框预设布局形态。
- `type?: 'default' | 'info' | 'success' | 'warning' | 'error'`（默认 `'default'`）：对话框标题左侧的状态圆章语义（`'default'` 不渲染状态图标，其余四类渲染对应色彩圆章）。
- `title?: string`（默认 `''`）：模态框标题。
- `content?: string`（默认 `''`）：模态框纯文本正文（也可使用默认插槽传入富布局）。
- `closable?: boolean`（默认 `true`）：是否展示头部右上角关闭按钮。
- `maskClosable?: boolean`（默认 `true`）：点击遮罩区域是否关闭模态框。
- `bordered?: boolean`（默认 `false`）：是否为面板、头部分割线与操作栏显示 `1px` 边框线。
- `loading?: boolean`（默认 `false`）：确认按钮加载中状态（展示旋转环并拦截确认点击）。
- `positiveText?: string`（默认 `''`）：主确认按钮文本（传非空字符串时自动渲染主色确认按钮）。
- `negativeText?: string`（默认 `''`）：次取消按钮文本（传非空字符串时自动渲染描边取消按钮）。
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
- 插槽 `#action`：自定义底部按钮操作区（覆盖默认 `positiveText` / `negativeText` 按钮组）。

## 小程序适配与未支持 Web 属性

- 受微信小程序原生限制，同一页面同一时刻仅建议激活一个可见 `<page-container>` 实例。
- 未支持的 Naive UI props：`to`、`teleport`、`trap-focus`、`auto-focus`、`close-on-esc`、`block-scroll`、`display-directive`、`transform-origin`、`segmented`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/modal.vue)
