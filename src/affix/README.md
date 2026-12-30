# NAffix 固钉

## 导入

```ts
import NAffix from 'fuckmp-ui/affix'
import type { AffixPosition, AffixProps } from 'fuckmp-ui/affix/types'
```

## 说明与视觉动效

`NAffix` 对标 Naive UI `n-affix`，将工具栏、分类条或底部结算栏钉在视口顶部或底部。默认采用 WebView 与 Skyline 渲染线程原生加速的 `position: sticky`（滚动过程 **0 次** 跨线程 `setData`），同时提供受控 `fixed` 视口吸附与阴影渐显过渡。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/affix.vue](../../examples/ui-showcase/src/pages/affix.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `top` | `number` | `0` | 顶部吸顶偏移距离（`px`） |
| `bottom` | `number` | `0` | 底部吸底偏移距离（`px`） |
| `position` | `'top' \| 'bottom'` | `'top'` | 吸附方位 |
| `fixed` | `boolean` | `false` | 是否强制切换为 `position: fixed` 全屏吸附态 |
| `z-index` (`zIndex`) | `number` | `900` | 层叠高度 |
| `background` | `string` | `''` | 容器背景色（吸顶遮挡下方内容时建议显式传入 `#ffffff`） |
| `bordered` | `boolean` | `false` | 是否展示底部分割线 |

## 事件与插槽

- 事件：`@change`（`fixed` 吸附状态变化 `affixed: boolean`）。
- 插槽：默认插槽（需吸顶固定的业务内容）。

## 小程序适配与未支持 Web 属性

- 注意：Skyline 下自定义组件宿主默认带布局盒子，若把 `<NAffix>` 放在窄小的子局部盒子内，`sticky` 生效范围限于父滚动容器；全页吸顶请直接放在页面顶层或 `<scroll-view>` 直接子级。
- 未支持的 Naive UI props：`listen-to`（DOM 元素选择器）、`trigger-top`、`trigger-bottom`。
