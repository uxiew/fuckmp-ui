# NTransfer 穿梭框

## 导入

```ts
import NTransfer from 'fuckmp-ui/transfer'
import type { TransferOption, TransferProps, TransferValue } from 'fuckmp-ui/transfer/types'
```

## 说明与视觉动效

`NTransfer` 对标 Naive UI `n-transfer`。考虑到手机竖屏宽度（`375px`）强摆桌面端左右双列会令长标题严重截断，本组件采用符合移动端直觉的顶部 Naive 分段胶囊切换栏（「待选列表 (N)」⇄「已选列表 (M)」），保留与 Naive UI 完全一致的 `options` + `v-model:value` 数据契约、待选过滤、全选与清空能力。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/transfer.vue](../../examples/ui-showcase/src/pages/transfer.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `Array<string \| number>` | `[]` | 已穿梭至目标列表的值数组 |
| `options` | `TransferOption[]` | `[]` | 全量候选项（含 `label`、`value`、`disabled`） |
| `source-title` (`sourceTitle`) | `string` | `'待选列表'` | 源列表页签标题 |
| `target-title` (`targetTitle`) | `string` | `'已选列表'` | 目标列表页签标题 |
| `source-filterable` (`sourceFilterable`) | `boolean` | `false` | 待选页签是否开启搜索过滤框 |
| `filter-placeholder` (`filterPlaceholder`) | `string` | `'搜索待选项'` | 搜索框占位文案 |
| `clearable` | `boolean` | `true` | 已选页签是否展示「清空已选」按钮 |
| `disabled` | `boolean` | `false` | 是否整体禁用 |

## 事件与插槽

- 事件：`@change`（目标值列表变化 `next: Array<string | number>`）。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 执行「清空已选」时自动保留 `disabled: true` 的锁定已选项，行为与 Naive UI 上游规范一致。
- 未支持的 Naive UI props：`virtual-scroll`、`render-source-list`、`render-target-label`、`target-filterable`。
