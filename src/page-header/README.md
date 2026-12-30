# NPageHeader 页头

## 导入

```ts
import NPageHeader from 'fuckmp-ui/page-header'
import type { PageHeaderProps } from 'fuckmp-ui/page-header/types'
```

## 说明与视觉动效

`NPageHeader` 对标 Naive UI `n-page-header`，用于详情页、工作台子视图顶部的信息聚合导航（返回箭头、竖线分隔、主副标题、右侧操作区与底部扩展栏），返回区点击带有 `0.18s` 背景按压反馈。区别于贴顶系统状态栏的 `NNavBar`，`NPageHeader` 位于业务内容区顶部。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/page-header.vue](../../examples/ui-showcase/src/pages/page-header.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `''` | 主标题文本 |
| `subtitle` | `string` | `''` | 副标题说明文本 |
| `back-text` (`backText`) | `string` | `''` | 返回箭头旁附加文字 |
| `show-back` (`showBack`) | `boolean` | `true` | 是否显示左侧返回区域 |
| `extra` | `string` | `''` | 右侧附加纯文本 |
| `bordered` | `boolean` | `false` | 是否显示底部分割边线 |

## 事件与插槽

- 事件：`@back`（点击左侧返回按钮时触发）。
- 插槽：`#header`（顶部面包屑位）、`#avatar`（标题前头像位）、`#extra`（右侧操作区）、默认插槽（正文摘要区）、`#footer`（底部标签页位）。

## 小程序适配与未支持 Web 属性

- 与全部 Web 插槽结构保持一致，无 VNode 依赖。
- 未支持的 Naive UI props：已覆盖 `NPageHeader` 全部核心属性（无额外专属 Web DOM 属性）。
