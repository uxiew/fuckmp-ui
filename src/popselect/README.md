# NPopselect 弹出选择

## 导入

```ts
import NPopselect from 'fuckmp-ui/popselect'
import type {
  PopselectOption,
  PopselectPlacement,
  PopselectProps,
  PopselectValue
} from 'fuckmp-ui/popselect/types'
```

## 说明与视觉动效

`NPopselect` 对标 Naive UI `n-popselect`，适合工具栏与卡片角落的就近快捷筛选，不抢占全屏 `<page-container>` 底部抽屉。内置 Naive 翠绿高亮勾选、`0.18s` 渐入与 `0.15s` 双阶段退场以及透明外部点击关闭遮罩。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/popselect.vue](../../examples/ui-showcase/src/pages/popselect.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string \| number \| Array<string \| number>` | `''` | 当前选中值或数组 |
| `v-model:show` | `boolean` | `false` | 控制浮层显隐 |
| `options` | `PopselectOption[]` | `[]` | 选项列表 |
| `multiple` | `boolean` | `false` | 是否开启多选模式 |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | 弹出方位 |
| `scrollable` | `boolean` | `false` | 是否启用纵向滚动容器 |
| `max-height` (`maxHeight`) | `number` | `210` | 滚动模式最大高度（`px`） |
| `disabled` | `boolean` | `false` | 是否禁用触发 |
| `empty-text` (`emptyText`) | `string` | `'暂无选项'` | 空列表提示文案 |
| `width` | `number` | `168` | 弹出菜单宽度（`px`） |

## 事件与插槽

- 事件：`@change`（值变更载荷）、`@update-show` / `@updateShow`。
- 插槽：`#trigger`（触发元素）、`#header`（菜单头部）、`#empty`（自定义空态）。

## 小程序适配与未支持 Web 属性

- 单选点击选项自动收起面板，多选保持面板展开并通过点击外部遮罩收起。
- 未支持的 Naive UI props：`render-label`、`node-props`、`virtual-scroll`、`to`。
