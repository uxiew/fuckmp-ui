# NActionSheet

基于微信原生 `<page-container position="bottom" round>` 封装的移动端底部动作菜单组件（对标 Naive UI `NDropdown` 在小程序触控场景下的原生交互形态）。

## 导入

```ts
import NActionSheet from 'fuckmp-ui/action-sheet'
import type { ActionSheetKey, ActionSheetOption, ActionSheetOptionType, ActionSheetProps } from 'fuckmp-ui/action-sheet/types'
```

## 说明与视觉动效

- 对齐 Naive UI 默认浅色语义色：主操作 `#18a058`、警告项 `#f0a020`、危险项 `#d03050`、分割线 `rgb(239, 239, 245)`，底部自动预留 `env(safe-area-inset-bottom)` 安全间距。
- 弹层由微信原生 `<page-container :duration="240">` 承载底部圆角滑入、半透明遮罩淡入与物理返回手势拦截；每个动作项通过原生 `hover-class` 提供 `.18s` 按压底色平滑过渡（零 `setData` 开销）。

## Props 与 v-model

- `v-model:show`（`boolean`，默认 `false`）：受控控制动作面板显隐。
- `title?: string`（默认 `''`）：面板顶部主标题。
- `description?: string`（默认 `''`）：面板顶部辅助描述文案。
- `options?: ActionSheetOption[]`（默认 `[]`）：动作项列表，结构为 `{ key: string | number, label: string, description?: string, type?: 'default' | 'primary' | 'warning' | 'error', disabled?: boolean }`。
- `cancelText?: string`（默认 `'取消'`）：底部独立取消按钮文案。
- `showCancel?: boolean`（默认 `true`）：是否显示底部取消按钮区。
- `closeOnSelect?: boolean`（默认 `true`）：点击非禁用动作项后是否自动收起面板。
- `maskClosable?: boolean`（默认 `true`）：点击半透明遮罩是否允许关闭面板。

## 事件与插槽

- 事件 `@select`：点击可用动作项时触发，参数为 `{ key: ActionSheetKey; option: ActionSheetOption }`。
- 事件 `@cancel`：点击底部取消按钮时触发。
- 事件 `@close`：遮罩关闭、取消或面板离场完成时触发。
- 插槽：无插槽（动作项通过结构化 `options` 数组声明）。

## 小程序适配与未支持 Web 属性

- 受微信小程序原生规范约束，同一页面同一时刻仅建议激活一个可见 `<page-container>` 实例。
- 未支持的 Naive UI props：Naive UI 浏览器端无同名 `NActionSheet`（对标 `NDropdown` 时不支持基于鼠标坐标定位的 `placement`、`trigger="hover" | "contextmenu"`、`x` / `y`、`render-label`、`render-icon`、`theme`、`theme-overrides`）。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/action-sheet.vue)
