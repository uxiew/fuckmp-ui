# NFloatButton 悬浮按钮

## 导入

```ts
import NFloatButton from 'fuckmp-ui/float-button'
import type { FloatButtonPosition, FloatButtonProps, FloatButtonShape, FloatButtonType } from 'fuckmp-ui/float-button/types'
```

## 说明与视觉动效

`NFloatButton` 对齐 Naive UI `n-float-button`，采用单层柔和阴影与 `hover-class` 零 `setData` `scale(0.92)` 弹性按压动效，支持页内相对排布（`position="relative"`）或视口悬浮定位（`position="fixed"`）。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/float-button.vue](../../examples/ui-showcase/src/pages/float-button.vue)。

## Props 与 v-model

- `position`：`'relative' | 'fixed'`，默认 `'relative'`。
- `right`：`number`，默认 `24`（`fixed` 模式下距右侧像素）。
- `bottom`：`number`，默认 `32`（`fixed` 模式下距底部像素）。
- `width`：`number`，默认 `44`。
- `height`：`number`，默认 `44`。
- `shape`：`'circle' | 'square'`，默认 `'circle'`。
- `type`：`'default' | 'primary'`，默认 `'default'`。
- `icon`：`string`，默认 `'＋'`。
- `description`：`string`，默认 `''`，图标下方短描述。
- `badge`：`string`，默认 `''`，右上角角标数字或文案。
- `disabled`：`boolean`，默认 `false`。

## 事件与插槽

- 事件：`click`（点击且未禁用时触发）。
- 插槽：`default` 默认插槽（自定义图标）、`#description`（自定义说明文字）。

## 小程序适配与未支持 Web 属性

- 采用单层 `box-shadow` 与 `hover-class` 视图线程按压缩放，兼容 WebView 与 Skyline。
- 未支持的 Naive UI props：`menuTrigger="hover"`（小程序无鼠标悬停，子菜单展开请配合 `NFloatButtonGroup` 点击展开）。
