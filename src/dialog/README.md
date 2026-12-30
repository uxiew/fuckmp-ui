# NDialog 对话框

## 导入

```ts
import NDialog from 'fuckmp-ui/dialog'
import { useDialog } from 'fuckmp-ui/dialog/composable'
import type {
  DialogIconPlacement,
  DialogOpenOptions,
  DialogProps,
  DialogType
} from 'fuckmp-ui/dialog/types'
```

## 说明与视觉动效

`NDialog` 对标 Naive UI `n-dialog` 与 `useDialog()`，专职语义化确认对话框（`info` / `success` / `warning` / `error`）。非内联模式下托管于原生 `<page-container position="center">`，入场叠加 `0.22s` `scale(0.9) -> scale(1)` 缩放过渡，主操作按钮支持 Skyline 兼容双圆裁剪加载旋转环；同时提供 `inline` 静态卡片模式以便在文档流中平铺预览。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/dialog.vue](../../examples/ui-showcase/src/pages/dialog.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:show` | `boolean` | `false` | 控制模态对话框显隐 |
| `type` | `'default' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'` | 语义状态与主按钮颜色 |
| `title` | `string` | `''` | 对话框标题 |
| `content` | `string` | `''` | 对话框正文文本 |
| `positive-text` (`positiveText`) | `string` | `''` | 确认按钮文案 |
| `negative-text` (`negativeText`) | `string` | `''` | 取消按钮文案 |
| `icon-placement` (`iconPlacement`) | `'left' \| 'top'` | `'left'` | 状态图标置于标题左侧或顶部居中 |
| `closable` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `mask-closable` (`maskClosable`) | `boolean` | `true` | 点击遮罩是否关闭 |
| `bordered` | `boolean` | `false` | 是否显示外边框 |
| `loading` | `boolean` | `false` | 确认按钮加载态 |
| `inline` | `boolean` | `false` | 是否以内联静态卡片渲染（不启用 `<page-container>`） |

## 事件与插槽

- 事件：`@positive-click` / `@positiveClick`、`@negative-click` / `@negativeClick`、`@close`、`@mask-click` / `@maskClick`、`@after-leave` / `@afterLeave`。
- 插槽：`#header`（自定义头部）、默认插槽（自定义主体）、`#action`（扩展底部动作区）。

## 小程序适配与未支持 Web 属性

- 小程序无 `document.body` 动态挂载容器，命令式调用通过 `const { dialogShow, warning, ... } = useDialog()` 编译期静态内联并绑定页面 `<NDialog>` 宿主，不占用额外运行时实例。
- 未支持的 Naive UI props：`auto-focus`、`block-scroll`、`close-on-esc`、`transform-origin`。
