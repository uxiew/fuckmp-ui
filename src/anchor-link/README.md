# NAnchorLink 锚点链接

## 导入

```ts
import NAnchorLink from 'fuckmp-ui/anchor-link'
import type { AnchorLinkProps } from 'fuckmp-ui/anchor-link/types'
```

## 说明与视觉动效

`NAnchorLink` 对标 Naive UI `n-anchor-link`，作为 `NAnchor` 的子组件自动注入 `fmp-ui-anchor` 关系上下文，点击即可切换父容器 `v-model:value` 并呈现左侧翠绿高亮指示条与 `0.2s` 色彩过渡，也支持通过 `active` 属性单独受控使用。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/anchor-link.vue](../../examples/ui-showcase/src/pages/anchor-link.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `''` | 链接展示标题 |
| `href` | `string` | `''` | 目标锚点标识（如 `#section-1`） |
| `indent` | `number` | `0` | 层级缩进阶数（每阶增加 `14px` 左内边距） |
| `active` | `boolean` | `false` | 脱离 `NAnchor` 独立使用时的激活态 |
| `disabled` | `boolean` | `false` | 是否禁用点击 |

## 事件与插槽

- 事件：`@click`（点击时触发，载荷 `href: string`）。
- 插槽：默认插槽（附加角标或补充说明）。

## 小程序适配与未支持 Web 属性

- 为避免小程序自定义组件递归自嵌套问题，子级层级改由兄弟平铺 `<NAnchorLink :indent="1" />` 表达，节点树浅且零递归开销。
- 未支持的 Naive UI props：无额外专属 Web 属性（嵌套子目录通过 `indent` 平铺代替组件递归）。
