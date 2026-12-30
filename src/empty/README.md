# NEmpty

列表无数据、搜索无结果时的空状态占位组件，图标尺寸与排版间距对齐 Naive UI `NEmpty`。

## 导入

```ts
import NEmpty from 'fuckmp-ui/empty'
import type { EmptyProps, EmptySize } from 'fuckmp-ui/empty/types'
```

## 说明与视觉动效

- 对齐 Naive UI 浅色次级灰 `rgb(118, 124, 130)` 与占位灰 `rgb(194, 194, 194)`，内置极简空盒图形，支持五档尺寸缩放（静态展示组件，通常与 `NButton` 等带按压动效的 `#extra` 操作组合使用）。

## Props 与 v-model

- `description?: string`（默认 `'No Data'`）：空状态说明文本。
- `showDescription?: boolean`（默认 `true`）：是否显示描述文本区。
- `showIcon?: boolean`（默认 `true`）：是否显示顶部空状态图标。
- `size?: 'tiny' | 'small' | 'medium' | 'large' | 'huge'`（默认 `'medium'`）：图标与文字的整体比例档位。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：自定义描述文案内容（覆盖 `description` 属性）。
- 插槽 `#icon`：自定义空状态图标节点。
- 插槽 `#extra`：底部附加引导操作区（如「刷新重试」或「新建」按钮）。

## 小程序适配与未支持 Web 属性

- 默认内置纯 CSS 几何盒子图标，不携带大体积图片资源，WebView 与 Skyline 零请求即刻渲染。
- 未支持的 Naive UI props：`render-icon`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/empty.vue)
