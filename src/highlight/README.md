# NHighlight 高亮文本

## 导入

```ts
import NHighlight from 'fuckmp-ui/highlight'
import type { HighlightProps } from 'fuckmp-ui/highlight/types'
```

## 说明与视觉动效

`NHighlight` 对标 Naive UI `n-highlight`，自动对 `patterns` 关键词做正则元字符安全转义（最长词优先匹配）并渲染半透明圆角荧光底色。底层遵循微信 Skyline 排版规范，采用单一外层 `<text>` 包裹子级 `<text>` 片段，长段落自然跨行折行不断裂。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/highlight.vue](../../examples/ui-showcase/src/pages/highlight.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 待高亮原始文本 |
| `patterns` | `string[]` | `[]` | 需高亮的关键词数组 |
| `case-sensitive` (`caseSensitive`) | `boolean` | `false` | 是否区分大小写 |
| `highlight-background` (`highlightBackground`) | `string` | `'rgba(24, 160, 88, 0.18)'` | 命中词背景色 |
| `highlight-color` (`highlightColor`) | `string` | `'#18a058'` | 命中词前景色 |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 小程序无 HTML `<mark>` 标签，统一以嵌套 `<text>` 实现双引擎一致的行内荧光高亮。
- 未支持的 Naive UI props：`highlight-tag`（DOM 标签名）、`highlight-class`、`highlight-style`（已拆分为类型安全的背景与文字色属性）。
