# NCard

通用白底卡片容器组件，间距档位、分割线与可关闭交互对齐 Naive UI `NCard`。

## 导入

```ts
import NCard from 'fuckmp-ui/card'
import type { CardProps, CardSize } from 'fuckmp-ui/card/types'
```

## 说明与视觉动效

- 对齐 Naive UI 浅色卡片：白色表面、`1px rgb(239, 239, 245)` 边框、`3px` 圆角，支持 `embedded` 浅灰内嵌底色与四档内边距。
- 开启 `closable` 时，右上角关闭按钮具备视图线程按压背景与缩放过渡；点击关闭会先触发 `180ms` 缩放淡出退场动画（`@keyframes fmp-ui-card-out`）再彻底卸载卡片。

## Props 与 v-model

- `title?: string`（默认 `''`）：卡片头部左对齐标题。
- `size?: 'small' | 'medium' | 'large' | 'huge'`（默认 `'medium'`）：卡片内边距与标题字号规格。
- `bordered?: boolean`（默认 `true`）：是否显示外围 `1px` 边框。
- `embedded?: boolean`（默认 `false`）：是否使用浅灰内嵌背景色 `rgb(250, 250, 252)`。
- `closable?: boolean`（默认 `false`）：是否展示右上角关闭按钮。

## 事件与插槽

- 事件 `@close`：点击右上角关闭按钮时触发。
- 默认插槽：卡片主体内容区。
- 插槽 `#header-extra`：卡片头部右侧附加状态或操作区（不单独提供 `#header` 插槽，头部主标题直接通过 `title` 属性传入）。
- 插槽 `#cover`：位于卡片顶部的通栏封面媒体插槽。
- 插槽 `#footer`：卡片底部补充信息区。
- 插槽 `#action`：带顶部分割线与浅灰底色的卡片底部操作栏。

## 小程序适配与未支持 Web 属性

- 宿主节点默认声明 `:host { display: block; width: 100%; }`，在纵向 Flex 容器中无需额外包裹即可自然撑满宽度。
- 未支持的 Naive UI props：`hoverable`、`segmented`、`content-scrollable`、`header-style` / `content-style` / `footer-style` / `action-style`、`header-class` / `content-class` / `footer-class` / `action-class`、`tag`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/card.vue)
