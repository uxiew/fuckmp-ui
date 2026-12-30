# NTag

紧凑状态标记、分类筛选与可移除标签组件，四档尺寸、六种语义配色与可选中交互对齐 Naive UI `NTag`。

## 导入

```ts
import NTag from 'fuckmp-ui/tag'
import type { TagProps, TagSize, TagType } from 'fuckmp-ui/tag/types'
```

## 说明与视觉动效

- 中号高度 `28px`（`tiny 18px / small 22px / large 34px`）、默认圆角 `3px`，语义柔和浅底色与描边色严格对齐 Naive UI 默认浅色标签。
- 标签背景色、文字色、边框色与不透明度具备 `.2s var(--fmp-ui-bezier)` 平滑过渡：在 `checkable` 可勾选筛选标签切换选中态时色彩柔和渐变，同时结合原生 `hover-class` 为标签点击与关闭按钮提供即时按压反馈。

## Props 与 v-model

- `v-model:checked`（`boolean`，默认 `false`）：开启 `checkable` 时的选中布尔状态。
- `type?: 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'`（默认 `'default'`）：标签语义配色（非 `checkable` 模式下生效）。
- `size?: 'tiny' | 'small' | 'medium' | 'large'`（默认 `'medium'`）：标签高度与字号规格。
- `round?: boolean`（默认 `false`）：是否使用胶囊圆角。
- `bordered?: boolean`（默认 `true`）：是否显示 `1px` 语义描边。
- `closable?: boolean`（默认 `false`）：是否在右侧显示 `×` 关闭按钮。
- `checkable?: boolean`（默认 `false`）：是否切换为可点击勾选/取消勾选的筛选标签模式。
- `disabled?: boolean`（默认 `false`）：禁用点击、勾选切换与关闭按钮。

## 事件与插槽

- 事件 `@click`：非禁用状态下点击标签主体时触发。
- 事件 `@close`：非禁用状态下点击右侧关闭按钮时触发（已使用 `catch:tap` 阻止冒泡，不会误触发外层 `@click` 或 `checkable` 翻转）。
- 默认插槽：标签文本内容。

## 小程序适配与未支持 Web 属性

- 宿主默认行内块级流式展示，推荐放入 `<NSpace>` 中构建多选筛选标签墙。
- 未支持的 Naive UI props：`color` 自定义对象 `{ color, borderColor, textColor }`、`strong`、`trigger-click-on-close`、`theme`、`theme-overrides`（不提供 `#avatar` 与 `#icon` 插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/tag.vue)
