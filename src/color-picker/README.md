# NColorPicker 颜色选择器

## 导入

```ts
import NColorPicker from 'fuckmp-ui/color-picker'
import type { ColorPickerProps, ColorPickerSize } from 'fuckmp-ui/color-picker/types'
```

## 说明与视觉动效

`NColorPicker` 对标 Naive UI `n-color-picker`，点击色样预览条弹出 `<page-container :duration="240" position="bottom" round>` 底部调色抽屉，集成预设色板（`swatches`）点击 `scale(1.12)` 选中反馈与 R / G / B / Alpha 原生 `<slider>` 实时调色，无需依赖 `<canvas>` 拾色像素回读即可在 WebView 与 Skyline 双引擎稳定运行。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/color-picker.vue](../../examples/ui-showcase/src/pages/color-picker.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string` | `'#18A058'` | 当前颜色值（不透明输出 `#RRGGBB`，含透明度输出 `rgba(...)`） |
| `v-model:show` | `boolean` | `false` | 控制底部调色抽屉显隐 |
| `swatches` | `string[]` | 10 种 Naive 语义色板 | 预设快捷色卡列表 |
| `show-alpha` (`showAlpha`) | `boolean` | `false` | 是否开启 Alpha 透明度滑杆 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 触发框高度尺寸 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `title` | `string` | `'选择颜色'` | 底部抽屉标题 |

## 事件与插槽

- 事件：`@change`（拖动滑杆或点击色板实时触发 `color: string`）、`@complete`（点击「确定」完成选色触发 `color: string`）、`@update-show` / `@updateShow`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 注意：`:host` 在 Skyline 中避免使用 `inline-block`，已统一通过块级弹性盒子承载触发栏；同页同一时刻仅限激活一个 `<page-container>`。
- 未支持的 Naive UI props：`modes`（HSL/HSV 多制式切换）、`eye-dropper`（浏览器吸管 API）、`placement`。
