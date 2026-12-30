---
name: fuckmp-ui
description: 使用 FuckMP UI（62 个对齐 Naive UI 视觉、动效与属性习惯的原生微信小程序 Vue 3 组件及静态 useMessage 组合式函数）搭建小程序页面。适用于在 FuckMP 工程中按需导入按钮、主题配置、栅格布局、表单校验、选择器、轮播、图片、表格、树形、日历、弹层抽屉与反馈组件，并确保 WebView 与 Skyline 双引擎零告警运行。不适用于浏览器端 Web Vue 应用。
compatibility: Requires fuckmp >= 0.1.0-beta.0, Vue >= 3.5.35, and WeChat Mini Program WebView or Skyline (glass-easel) runtime.
metadata:
  author: uxiew
  version: 0.1.0-beta.1
---

# FuckMP UI 组件库开发指南

`fuckmp-ui` 是专为 `fuckmp` 编译器打造的 Naive UI 风格原生微信小程序组件库，当前提供 **62 个**组件（含 4 个零实例编译期内联布局组件 `NSpace`、`NDivider`、`NGrid`、`NGi`）与 1 个编译期静态展开的 `useMessage()` 组合式函数。所有组件均对齐 Naive UI 默认主题色板与细腻过渡动效，并在传统 WebView 与 Skyline（`glass-easel`）双渲染引擎下零告警编译运行。

## 何时使用

- 在 `fuckmp` 小程序项目中选型、导入和组合 UI 组件构建业务页面
- 把 Web 端 Naive UI 页面或设计稿迁移为微信小程序原生页面
- 实现表单异步规则校验（`NForm` + `NFormItem`）、底部滚轮/弹层选择器、树表日历展示或顶部消息反馈
- 通过 `NConfigProvider` 或 `--fmp-ui-*` CSS 变量定制亮暗主题与品牌色
- 自定义扩展符合双引擎动效与零编译器告警标准的业务组件

## 任务路由表

| 任务场景 | 首选做法 | 深入参考资料 |
| --- | --- | --- |
| 查询 62 个组件的导入路径、`v-model` 通道名、关键属性或 Naive UI Web 组件替代映射 | 一律使用 `fuckmp-ui/<kebab-name>` 深路径按需导入，核对具名 `v-model` 通道 | [62 组件速查与映射表](references/component-catalog.md) |
| 编写 `NForm` 表单校验、`<page-container>` 模态抽屉、`useMessage()`、栅格或树表日历交互 | 复用经过编译门禁验证的标准模板，使用 `useTemplateRef` 调用组件暴露方法 | [表单、弹层与动效配方](references/forms-overlays-and-motion.md) |
| 处理自定义组件宿主宽度、Skyline 样式雷区、单载荷 `defineEmits` 或零告警 `computed` | 遵循双引擎 WXSS 红线与 `fuckmp` 零降级脚本规范 | [双引擎与编译器避坑指南](references/wechat-skyline-gotchas.md) |

## 核心接入规范

### 1. 强制深路径按需导入（无聚合根包）

`fuckmp-ui` 不设全量根入口（避免小程序主包打入未使用的自定义组件），每个组件、公开类型和静态 Composable 均从独立子路径导入：

```ts
import NButton from 'fuckmp-ui/button'
import type { ButtonProps } from 'fuckmp-ui/button/types'
import { useMessage } from 'fuckmp-ui/message/composable'
```

### 2. 对齐 Naive UI 具名 `v-model` 通道

为保持与 Naive UI 一致的开发直觉，`fuckmp-ui` 采用语义化具名 `v-model` 通道（而非千篇一律的未命名 `v-model`）：

- **表单输入与选择器**：`v-model:value`（`NInput`、`NInputNumber`、`NSwitch`、`NSelect`、`NCascader`、`NDatePicker`、`NTimePicker`、`NRate`、`NSlider`、`NRadioGroup`、`NCheckboxGroup`、`NTabs`、`NCalendar`）
- **单项勾选与标签**：`v-model:checked`（`NCheckbox`、`NRadio`、`NTag`）
- **浮层与回顶显隐**：`v-model:show`（`NModal`、`NDrawer`、`NActionSheet`、`NMessage`、`NPopover`、`NBackTop`，以及选择器弹层显隐）
- **特定业务通道**：`v-model:file-list`（`NUpload`）、`v-model:page`（`NPagination`）、`v-model:current`（`NSteps`）、`v-model:current-index`（`NCarousel`）、`v-model:expanded-names`（`NCollapse`）、`v-model:expanded`（`NEllipsis`）、`v-model:expanded-keys` / `v-model:selected-keys` / `v-model:checked-keys`（`NTree`）

### 3. 布局容器优先选编译期内联组件

排版与间距优先使用 `NSpace`、`NGrid` + `NGi`、`NDivider`。它们声明了 `<template fmp-mode="inline">`，编译期直接展开为原生 `<view>`，**0 个**自定义组件实例、**0 层**额外宿主包裹节点。

### 4. 常见 Web Naive UI 组件到小程序替代方案

- `NTooltip` -> 使用 `NPopover` 并设置 `theme="dark"`（触屏点击触发反色气泡）
- `NDropdown` / `NPopselect` -> 使用 `NActionSheet` 或 `NSelect`（底部原生 `<page-container>` 圆角动作面板）
- `NPopconfirm` -> 使用 `NModal`（`preset="dialog"`）或带 `#footer` 确认按钮的 `NPopover`
- `NFlex` -> 使用 `NSpace`（零实例内联 Flex 容器）
- `NLayoutHeader` / 顶部栏 -> 使用 `NNavBar`（自动避让状态栏与微信右上角胶囊按钮）

## 高频避坑清单

1. **不要把 `<NModal>` / `<NDrawer>` 同屏同时设为 `show=true`**：它们底层基于微信原生 `<page-container>`（自带物理返回键拦截与原生滑入动画），微信小程序规定同一页面同一时刻只能挂载一个激活的 `<page-container>`。
2. **自定义 `NGrid` 列数或间距时同步传给 `NGi`**：`NGrid` 与 `NGi` 是编译期零实例内联组件，无运行时上下文；若 `<NGrid :cols="12" :x-gap="12">`，请同步写 `<NGi :cols="12" :x-gap="12" :span="6">`。
3. **`NSteps` / `NTimeline` / `NBreadcrumb` 末尾子项加上 `last`**：微信小程序无跨自定义组件宿主的 `:last-child` CSS 选择器，末尾项传入 `last` 可自动隐藏尾部延长线或分隔符。
4. **编写新组件或页面计算属性时保持零编译器告警**：`defineEmits` 每个事件只传 **1 个** payload（多字段合并为单个对象），`ref()` 初始值使用字面量并在 `onMounted` / `watch(..., { immediate: true })` 中同步 props，`computed` 内部避免调用跨函数外部辅助方法。详见 [双引擎与编译器避坑指南](references/wechat-skyline-gotchas.md)。
