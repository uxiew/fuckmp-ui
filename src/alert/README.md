# NAlert

面向页面内嵌状态反馈的提示条组件，默认占满父级宽度，视觉配色与退出过渡对齐 Naive UI `NAlert`。

## 导入

```ts
import NAlert from 'fuckmp-ui/alert'
import type { AlertProps, AlertType } from 'fuckmp-ui/alert/types'
```

## 说明与视觉动效

- 对齐 Naive UI 浅色提示条的柔和底色、边框色与语义圆章图标（`info` `#2080f0`、`success` `#18a058`、`warning` `#f0a020`、`error` `#d03050`）。
- 点击关闭按钮时不会瞬间闪断，而是进入两阶段 `closing` 状态播放 `180ms` 向上微移淡出关键帧（`@keyframes fmp-ui-alert-out`，`--fmp-ui-bezier-ease-in`）后再卸载节点；关闭按钮同时具备视图线程按压透明度与缩放反馈。

## Props 与 v-model

- `title?: string`（默认 `''`）：提示条标题文本。
- `type?: 'default' | 'info' | 'success' | 'warning' | 'error'`（默认 `'default'`）：提示语义类型。
- `closable?: boolean`（默认 `false`）：是否渲染右上角关闭按钮。
- `bordered?: boolean`（默认 `true`）：是否显示 `1px` 语义描边。
- `showIcon?: boolean`（默认 `true`）：是否显示左侧语义状态圆章图标。

## 事件与插槽

- 事件 `@close`：点击关闭按钮开始收起提示条时触发。
- 默认插槽：提示条正文说明内容。
- 插槽 `#icon`：自定义左侧状态图标（覆盖内置语义字符圆章）。

## 小程序适配与未支持 Web 属性

- 内部退场计时器已做页面卸载序号保护与无 `setTimeout` 裸沙箱降级，兼容 WebView 与 Skyline 双引擎。
- 未支持的 Naive UI props：`on-after-leave`、`marquee`、`theme`、`theme-overrides`（亦不提供 `#header` 与 `#close-icon` 插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/alert.vue)
