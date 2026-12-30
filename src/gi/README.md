# NGi

与 `NGrid` 搭配使用的编译期内联（`fmp-mode="inline"`）栅格列组件，对静态 `span` / `cols` / `offset` 在编译期直接折叠为纯静态百分比 `style`，零 WXS 与零组件实例开销。

## 导入

```ts
import NGi from 'fuckmp-ui/gi'
import type { GiProps } from 'fuckmp-ui/gi/types'
```

## 说明与视觉动效

- 当传入静态字面量（如 `:span="12" :cols="24"`）时，`fuckmp` 编译器直接将其静态折叠为 `width: 50%;`；当绑定动态响应式变量时自动生成合法 ES5 WXML 表达式。
- `span <= 0` 时自动隐藏（`display: none`），`suffix=true` 时通过 `margin-left: auto` 将操作区推至当前行最右侧，完整复刻 Naive UI 搜索栏尾部吸附体验。

## Props 与 v-model

- `span?: number`（默认 `1`）：当前栅格项占据的列数（`<= 0` 时隐藏）。
- `cols?: number`（默认 `24`）：总列数基数（与父级 `NGrid` 的 `cols` 对齐）。
- `offset?: number`（默认 `0`）：左侧偏移列数。
- `xGap?: number`（默认 `0`）：水平列间距（单位 `px`，自动拆分为左右各半内边距）。
- `suffix?: boolean`（默认 `false`）：是否作为行尾后缀项自动靠右对齐。

## 事件与插槽

- 默认插槽：栅格列内部内容。

## 小程序适配与未支持 Web 属性

- `fmp-mode="inline"` 在编译期无跨组件运行时上下文，若父级 `NGrid` 修改了 `cols` 或 `xGap`，请显式传入 `<NGi :cols="..." :x-gap="...">`。
- 未支持的 Naive UI props：响应式断点字符串表达式（如 `span="24 m:12 l:8"`，小程序屏幕宽度固定，建议直接绑定数值或 `computed`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/gi.vue)
