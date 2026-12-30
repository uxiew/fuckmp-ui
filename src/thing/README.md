# NThing 东西

## 导入

```ts
import NThing from 'fuckmp-ui/thing'
import type { ThingProps } from 'fuckmp-ui/thing/types'
```

## 说明与视觉动效

`NThing` 对标 Naive UI `n-thing`，常与 `NListItem`、`NCard` 组合编排评论流、动态卡片、订单商品摘要等经典「左图右文 + 下方操作栏」结构，支持 `contentIndented` 控制正文与页脚是否跟随标题左边缘缩进对齐。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/thing.vue](../../examples/ui-showcase/src/pages/thing.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `''` | 标题文本 |
| `title-extra` (`titleExtra`) | `string` | `''` | 标题行右侧补充文本 |
| `description` | `string` | `''` | 标题下副描述信息 |
| `content` | `string` | `''` | 正文文本 |
| `footer` | `string` | `''` | 底部备注文本 |
| `content-indented` (`contentIndented`) | `boolean` | `false` | 正文、页脚与操作栏是否对齐头像右侧缩进 |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：`#avatar`、`#header`、`#header-extra`、`#description`、默认插槽（正文）、`#footer`、`#action`（全部 7 个 Naive UI 标准插槽完整对齐）。

## 小程序适配与未支持 Web 属性

- 完整保留 Naive UI `NThing` 全部属性与 7 个语义插槽，无任何降级。
- 未支持的 Naive UI props：`content-style`、`description-style`（建议直接通过插槽自定义子节点样式）。
