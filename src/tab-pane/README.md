# NTabPane 标签面板

对齐 Naive UI `n-tab-pane` 的声明式标签页子组件，作为 `<NTabs>` 的子元素通过微信原生 `relations` 自动向父级注册页签头并按激活态管理面板挂载与显隐。

## 导入

```ts
import NTabPane from 'fuckmp-ui/tab-pane'
import type { TabPaneDisplayDirective, TabPaneProps } from 'fuckmp-ui/tab-pane/types'
```

## 说明与视觉动效

- 支持 `displayDirective="if"`（默认，未激活时彻底裁剪 WXML 子树）、`"show"`（全程挂载，以原生 `hidden` 切换以保留内部滚动/输入状态）与 `"show:lazy"`（首次激活时懒挂载，之后保活）。
- 切换激活项时自动联动父级 `<NTabs>` 的底部平滑滑动指示条与面板淡入动画。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/tab-pane.vue](../../examples/ui-showcase/src/pages/tab-pane.vue)。

## Props 与 v-model

- `name: string`（必填）：页签唯一标识键，与父级 `NTabs` 的 `v-model:value` 对应。
- `tab?: string`（默认 `''`，回退为 `name`）：显示在父级标签栏上的标题文本。
- `disabled?: boolean`（默认 `false`）：是否禁用该页签点击切换。
- `closable?: boolean`（默认 `false`）：在父级 `type="card"` 模式下是否允许关闭该页签。
- `displayDirective?: 'if' | 'show' | 'show:lazy'`（默认 `'if'`）：面板内容挂载与保活指令策略。

## 事件与插槽

- 事件：无直接自定义事件（切换与关闭事件统一在父级 `NTabs` 上监听 `@change` 与 `@close`）。
- 插槽：`default` 默认插槽，承载当前页签面板内容。

## 小程序适配与未支持 Web 属性

- 通过 `useId()` 生成稳定实例 ID 并在 `attached` / `detached` 生命周期向祖先 `NTabs` 注册与注销，无需父组件遍历运行时 VNode。
- 未支持的 Naive UI props：`tab-props`（页签头自定义 VNode `#tab` 插槽受小程序跨组件 slot 限制未提供，请通过 `tab` 字符串属性传入）。
