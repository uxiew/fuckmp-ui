# NMention 提及

## 导入

```ts
import NMention from 'fuckmp-ui/mention'
import type { MentionInputType, MentionOption, MentionProps } from 'fuckmp-ui/mention/types'
```

## 说明与视觉动效

`NMention` 对标 Naive UI `n-mention`，利用微信原生 `<input>` / `<textarea>` 的 `detail.cursor` 光标偏移精准识别 `@` 前缀词元并展开提及菜单，支持 `0.18s` `fadeInScaleUp` 缩放淡入与 `0.15s` 双阶段退场。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/mention.vue](../../examples/ui-showcase/src/pages/mention.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string` | `''` | 当前输入文本 |
| `options` | `MentionOption[]` | `[]` | 可提及成员候选项（含 `label`、`value`、`avatarText`、`disabled`） |
| `prefix` | `string` | `'@'` | 触发前缀字符 |
| `separator` | `string` | `' '` | 词元分隔字符 |
| `type` | `'input' \| 'textarea'` | `'input'` | 单行或多行输入形态 |
| `placeholder` | `string` | `'输入 @ 提及成员'` | 占位提示 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `clearable` | `boolean` | `false` | 是否展示清空按钮 |

## 事件与插槽

- 事件：`@select`（选中成员 `option: MentionOption`）、`@search`（触发检索 `{ pattern: string; prefix: string }`）、`@update-value` / `@updateValue`、`@focus`、`@blur`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 小程序不支持获取文本内任意光标的精确像素坐标（无 DOM Selection API），提及菜单统一对齐输入框底部宽幅展开，更契合移动端触控点按。
- 未支持的 Naive UI props：`autosize`、`loading`、`placement`、`render-label`、`to`。
