# NSwitch

视觉尺寸、轨道色彩、橡皮筋按压形变、滑块过渡、自定义取值以及文字/图标插槽全面对齐 Naive UI `NSwitch` 的开关组件。

## 导入

```ts
import NSwitch from 'fuckmp-ui/switch'
import type { SwitchProps, SwitchSize, SwitchValue } from 'fuckmp-ui/switch/types'
```

## 说明与视觉动效

- 对齐 Naive UI 默认浅色尺寸：中号轨道 `40 × 22 px`（小号 `32 × 18 px`、大号 `48 × 26 px`），未开启轨道色 `rgb(219, 219, 223)`，开启态主色 `#18a058`。
- **丝滑位移 + 橡皮筋按压拉宽动效**：切换开关时轨道背景色、滑块 `left` 与滑块 `width` 均以 `.3s var(--fmp-ui-bezier)` 平滑过渡；默认开启 `rubberBand` 后，手指按下瞬间（`touchstart`）滑块向内侧弹性拉宽 `4px`（开启态时同步左移补偿保持右边缘锚定），松开或切换后自然回弹，手感与 Web Naive UI 如出一辙。
- **Skyline 安全加载环**：`loading` 态滑块中心的旋转小圆环采用双半圆 `overflow: hidden` 裁剪均匀主色边框，彻底杜绝 Skyline 引擎下 `border-right-color: transparent` 退化为方形框的缺陷。

## Props 与 v-model

- `v-model:value`（`boolean | string | number`，默认 `false`）：当前开关绑定值。
- `checkedValue?: boolean | string | number`（默认 `true`）：开启状态对应的绑定值（支持直接绑定 `'on' / 'off'` 或 `1 / 0`）。
- `uncheckedValue?: boolean | string | number`（默认 `false`）：关闭状态对应的绑定值。
- `rubberBand?: boolean`（默认 `true`）：是否启用触控按压时的滑块橡皮筋弹性拉宽动效。
- `round?: boolean`（默认 `true`）：是否为胶囊圆形轨道与圆形滑块（设为 `false` 时切换为 `3px / 2px` 方形圆角开关）。
- `size?: 'small' | 'medium' | 'large'`（默认 `'medium'`）：开关轨道与滑块尺寸规格。
- `loading?: boolean`（默认 `false`）：加载中状态，在滑块内展示旋转指示环并拦截切换点击。
- `disabled?: boolean`（默认 `false`）：禁用状态，降低不透明度并拦截切换。

## 事件与插槽

- 事件 `@change`：用户点击切换开关状态时触发，参数为切换后的新值 `SwitchValue`。
- 插槽 `#checked`：开启状态下在轨道左侧展示的短文本或符号（如 `开`、`ON`）。
- 插槽 `#unchecked`：关闭状态下在轨道右侧展示的短文本或符号（如 `关`、`OFF`）。
- 插槽 `#icon`：滑块圆形按钮中心自定义图标（`loading=false` 时渲染）。

## 小程序适配与未支持 Web 属性

- 轨道内 `#checked` / `#unchecked` 标签同样采用常驻挂载 + `opacity .25s` 交叉淡入淡出，避免文字切换抖动。
- 未支持的 Naive UI props：`default-value`、`rail-style`、`spin-props`、`theme`、`theme-overrides`（不提供 `#checked-icon` / `#unchecked-icon` 分离图标插槽，可在 `#icon` 中根据当前值渲染）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/switch.vue)
