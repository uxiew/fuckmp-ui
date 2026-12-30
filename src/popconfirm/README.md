# NPopconfirm 气泡确认

## 导入

```ts
import NPopconfirm from 'fuckmp-ui/popconfirm'
import type { PopconfirmPlacement, PopconfirmProps, PopconfirmType } from 'fuckmp-ui/popconfirm/types'
```

## 说明与视觉动效

`NPopconfirm` 对标 Naive UI `n-popconfirm`，在触发元素旁就近弹出轻量确认气泡，无需打断整页流或抢占 `<page-container>`。内置四种状态圆章（`warning` / `error` / `info` / `success`）、按钮按压 `scale(0.96)` 微反馈、`0.18s` 渐入与 `0.15s` 双阶段渐退动效。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/popconfirm.vue](../../examples/ui-showcase/src/pages/popconfirm.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:show` | `boolean` | `false` | 控制确认气泡显隐 |
| `content` | `string` | `''` | 确认提示文案 |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 气泡弹出方位 |
| `positive-text` (`positiveText`) | `string` | `'确认'` | 确认按钮文案（传空隐藏） |
| `negative-text` (`negativeText`) | `string` | `'取消'` | 取消按钮文案（传空隐藏） |
| `show-icon` (`showIcon`) | `boolean` | `true` | 是否显示左侧状态圆章 |
| `show-arrow` (`showArrow`) | `boolean` | `true` | 是否显示指向菱形箭头 |
| `type` | `'warning' \| 'info' \| 'error' \| 'success'` | `'warning'` | 状态徽标与主按钮色调 |
| `disabled` | `boolean` | `false` | 是否禁用点击触发 |
| `width` | `number` | `220` | 气泡面板宽度（`px`） |

## 事件与插槽

- 事件：`@positive-click` / `@positiveClick`、`@negative-click` / `@negativeClick`、`@update-show` / `@updateShow`。
- 插槽：`#trigger`（触发器）、默认插槽（自定义确认正文）、`#action`（扩展底部按钮）。

## 小程序适配与未支持 Web 属性

- 采用相对定位浮层 + 透明全屏关闭遮罩，兼容 WebView 与 Skyline 双引擎。
- 未支持的 Naive UI props：`positive-button-props`、`negative-button-props`、`to`、`flip`。
