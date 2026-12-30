# NTabs

覆盖 Naive UI `line`、`bar`、`card`、`segment` 四大页签形态的导航切换组件，内置基于 `useTemplateRef` 实测几何位置的平滑滑动指示条与分段胶囊滑块动效。

## 导入

```ts
import NTabs from 'fuckmp-ui/tabs'
import type { TabOption, TabsJustifyContent, TabsProps, TabsSize, TabsType } from 'fuckmp-ui/tabs/types'
```

## 说明与视觉动效

- 完整支持 Naive UI 四种经典页签风格：`line`（底部分割线 + 激活底条）、`bar`（无底部分割线的纯净指示条）、`card`（描边卡片式标签栏）以及 `segment`（浅灰槽底 `rgb(247, 247, 250)` 分段控制器）。
- **实测平滑滑动指示条与分段胶囊**：挂载及切换页签、尺寸或类型时，组件通过 `useTemplateRef`（编译为 `createSelectorQuery().in(this)`）实测激活页签相对导航栏的精确 `left` 与 `width`：
  - `line` / `bar` 模式下，底部 `2px` 主色横条通过 `transform: translateX(...) + width`（`.28s var(--fmp-ui-bezier)`）丝滑横移与伸缩（首次测量就绪前自动以每项下划线兜底，零首屏闪烁）；
  - `segment` 模式下，带微阴影的纯白胶囊背景块在槽内沿横轴平滑滑向目标项；
  - 开启 `animated`（默认开启）时，下方内容面板在每次切换页签时同步触发双相位微位移淡入动画（`@keyframes fmp-ui-tabs-pane-a / b`）。

## Props 与 v-model

- `v-model:value`（`string`，默认 `''`）：当前激活页签的 `name`。
- `options?: TabOption[]`（默认 `[]`）：页签配置数组，单条结构为 `{ name: string, tab: string, disabled?: boolean }`。
- `type?: 'line' | 'bar' | 'card' | 'segment'`（默认 `'line'`）：页签视觉样式类型。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：页签字号与内边距规格。
- `justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'`：非 `segment` 模式下标签栏主轴对齐分布方式。
- `animated?: boolean`（默认 `true`）：切换页签时是否为下方内容区播放平滑淡入过渡动画。

## 事件与插槽

- 事件 `@change`：点击未禁用的非当前页签完成切换时触发，参数为新页签名 `string`。
- 默认插槽：当前激活页签对应的面板内容区。

## 小程序适配与未支持 Web 属性

- 小程序自定义组件 slot 不支持运行时遍历子 VNode 提取标题，因此页签头统一通过类型安全的 `options` 数组声明，不单独提供 `NTabPane` 子组件。
- 未支持的 Naive UI props：`placement`（固定顶部水平排列）、`closable` / `addable` 动态增删页签、`tabs-padding`、`bar-width`、`pane-class` / `pane-style`、`theme`、`theme-overrides`（不提供 `#prefix` / `#suffix` 导航栏两侧插槽）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/tabs.vue)
