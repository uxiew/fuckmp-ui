# NResult

操作结果与异常状态反馈页组件，覆盖常见语义状态与 HTTP 状态码，适用于提交成功、审核等待、权限不足或空页面引导。

## 导入

```ts
import NResult from 'fuckmp-ui/result'
import type { ResultProps, ResultSize, ResultStatus } from 'fuckmp-ui/result/types'
```

## 说明与视觉动效

- 语义圆章底色与字号层级对齐 Naive UI `NResult`（`info` `#2080f0`、`success` `#18a058`、`warning` / `403` `#f0a020`、`error` / `500` `#d03050`）。
- 状态徽章采用无边框纯填充圆形/胶囊设计，确保在 WebView 与 Skyline 引擎下边缘锐利一致；底部 `#footer` 常搭配带波纹动效的 `NButton` 承接下一步操作。

## Props 与 v-model

- `status?: 'info' | 'success' | 'warning' | 'error' | '404' | '403' | '500'`（默认 `'info'`）：结果状态类型。
- `title?: string`（默认 `''`）：居中主标题文本。
- `description?: string`（默认 `''`）：主标题下方的辅助说明段落。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：图标、标题与间距的整体尺寸档位。

## 事件与插槽

- 事件：无自定义事件。
- 默认插槽：位于描述下方、页脚上方的附加详情说明区。
- 插槽 `#icon`：自定义顶部状态插画或图标节点。
- 插槽 `#footer`：底部操作按钮区。

## 小程序适配与未支持 Web 属性

- 内置轻量矢量语义字符圆章，不捆绑大型多色 SVG 插画从而避免小程序主包体积膨胀（需要品牌插画时可通过 `#icon` 传入按需加载图片）。
- 未支持的 Naive UI props：`418` 状态码预设、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/result.vue)
