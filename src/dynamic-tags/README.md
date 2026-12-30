# NDynamicTags 动态标签

## 导入

```ts
import NDynamicTags from 'fuckmp-ui/dynamic-tags'
import type { DynamicTagsProps, DynamicTagsSize, DynamicTagsType } from 'fuckmp-ui/dynamic-tags/types'
```

## 说明与视觉动效

`NDynamicTags` 对标 Naive UI `n-dynamic-tags`，提供标签集合的原地新增与删除交互。新增标签胶囊以 `0.18s` 弹性曲线缩放进入；点击虚线添加按钮原地切换为带翠绿聚焦光环的内联 `<input>`，回车或失焦自动提交。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/dynamic-tags.vue](../../examples/ui-showcase/src/pages/dynamic-tags.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string[]` | `[]` | 当前标签字符串列表 |
| `max` | `number` | `0` | 最大标签数（`<= 0` 表示不限制） |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 标签与添加按钮尺寸 |
| `type` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'default'` | 标签语义色类型 |
| `closable` | `boolean` | `true` | 是否允许移除已有标签 |
| `disabled` | `boolean` | `false` | 是否整体禁用 |
| `round` | `boolean` | `false` | 是否使用胶囊圆角 |
| `add-text` (`addText`) | `string` | `'+ 添加'` | 新增触发按钮文案 |
| `input-placeholder` (`inputPlaceholder`) | `string` | `'输入标签'` | 内联输入框占位提示 |

## 事件与插槽

- 事件：`@create`（新增标签载荷 `label: string`）、`@close`（移除标签载荷 `{ index: number; value: string }`）、`@update-value` / `@updateValue`（最新数组 `tags: string[]`）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 针对小程序事件单 `detail` 约束，`@close` 采用结构化载荷 `{ index, value }`。
- 未支持的 Naive UI props：`render-tag`（VNode 渲染函数）、`input-style`、`tag-style`、`color`。
