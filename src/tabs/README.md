# NTabs

覆盖 Naive UI `line`、`bar`、`card`、`segment` 四大页签形态的导航切换组件，同时支持声明式 `<NTabs><NTabPane>` 子组件组合与 `:options` 数据驱动模式，内置基于 `useTemplateRef` 实测几何位置的平滑滑动指示条与分段胶囊滑块动效。

## 导入

```ts
import NTabs from 'fuckmp-ui/tabs'
import NTabPane from 'fuckmp-ui/tab-pane'
import type { RegisteredTabPane, TabOption, TabsContext, TabsJustifyContent, TabsProps, TabsSize, TabsType } from 'fuckmp-ui/tabs/types'
```

## 说明与视觉动效

- **声明式 `<NTabPane>` 与 `:options` 双模式**：子级 `<NTabPane>` 通过微信原生 `relations`（`provide` / `inject`）自动向 `<NTabs>` 注册与同步标题、禁用及可关闭属性，亦可直接传入 `:options` 数组。
- **实测平滑滑动指示条与分段胶囊**：挂载及切换页签时通过 `useTemplateRef` 实测激活页签相对导航栏的精确 `left` 与 `width`，驱动 `line` / `bar` 底部横条或 `segment` 白色胶囊平滑横移；`type="card"` 支持 `closable` 关闭按钮与 `addable` 新增按钮。

## Props 与 v-model

- `v-model:value`（`string`，默认 `''`）：当前激活页签的 `name`。
- `defaultValue?: string`（默认 `''`）：非受控模式下的初始激活页签 `name`。
- `options?: TabOption[]`（默认 `[]`）：数据驱动页签数组，结构为 `{ name: string, tab: string, disabled?: boolean, closable?: boolean }`。
- `type?: 'line' | 'bar' | 'card' | 'segment'`（默认 `'line'`）：页签视觉样式类型。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：页签字号与内边距规格。
- `justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'`：非 `segment` 模式下标签栏主轴对齐分布方式。
- `animated?: boolean`（默认 `true`）：切换页签时是否为下方内容区播放淡入过渡动画。
- `closable?: boolean`（默认 `false`）：`type="card"` 模式下是否显示页签关闭按钮。
- `addable?: boolean`（默认 `false`）：`type="card"` 模式下是否在末尾显示新增页签按钮。

## 事件与插槽

- 事件 `@change`：切换至新页签时触发，参数为新页签名 `string`。
- 事件 `@close`：`type="card"` 下点击页签关闭按钮时触发，参数为目标页签名 `string`。
- 事件 `@add`：`type="card"` 下点击新增按钮时触发。
- 默认插槽：放置若干 `<NTabPane>` 子组件，或放置 `:options` 模式下的激活面板内容。
- 插槽 `#prefix`：标签栏左侧前缀区域（未传时不渲染多余节点）。
- 插槽 `#suffix`：标签栏右侧后缀附加区（未传时不渲染多余节点）。

## 小程序适配与未支持 Web 属性

- `<NTabPane>` 标题统一通过字符串 `tab` 属性向父级 `<NTabs>` 同步，规避小程序原生 slot 无法跨组件传送任意 VNode 标题节点的限制。
- 未支持的 Naive UI props：`placement`（固定顶部水平排列）、`tabs-padding`、`bar-width`、`pane-class` / `pane-style`、`before-leave`、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/tabs.vue)
