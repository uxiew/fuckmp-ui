# NCode 代码

## 导入

```ts
import NCode from 'fuckmp-ui/code'
import type { CodeProps } from 'fuckmp-ui/code/types'
```

## 说明与视觉动效

`NCode` 对标 Naive UI `n-code`，内置零外部依赖的轻量词法分词器（无需引入数百 KB 的 `highlight.js` 主包），即可对关键字、字符串、字面量数值与单行注释进行清晰着色，并支持行号列、自动折行（`wordWrap`）与行内代码胶囊（`inline`）。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/code.vue](../../examples/ui-showcase/src/pages/code.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `code` | `string` | `''` | 待展示源码字符串 |
| `language` | `string` | `'ts'` | 语言标识 |
| `show-line-numbers` (`showLineNumbers`) | `boolean` | `false` | 是否显示左侧行号 |
| `word-wrap` (`wordWrap`) | `boolean` | `false` | 超宽代码是否自动折行（默认横向 `<scroll-view>` 滚动） |
| `inline` | `boolean` | `false` | 是否渲染为单行内联代码标签 |
| `trim` | `boolean` | `true` | 是否自动裁掉首尾空行 |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 采用外层 `<text user-select>` 嵌套着色 `<text>` 词元，支持微信原生手势长按选词复制且在 Skyline 下折行正常。
- 未支持的 Naive UI props：`hljs`（外部 `highlight.js` 实例，小程序包体积敏感故内置零依赖分词器）。
