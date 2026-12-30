---
name: fuckmp-ui
description: 使用 FuckMP UI（129 个对齐 Naive UI 视觉、动效与属性习惯的原生微信小程序 Vue 3 组件及 useMessage、useDialog、useNotification、useLoadingBar、useModal 五个静态组合式函数）搭建小程序页面。适用于在 FuckMP 工程中按需导入布局排版、导航页签、栅格表单校验、验证码、颜色与树型选择器、二维码、虚拟列表、热力图、表格、日历、弹层抽屉与命令式反馈组件，并确保 WebView 与 Skyline 双引擎零告警运行。不适用于浏览器端 Web Vue 应用。
compatibility: Requires fuckmp >= 0.1.0-beta.0, Vue >= 3.5.35, and WeChat Mini Program WebView or Skyline (glass-easel) runtime.
metadata:
  author: uxiew
  version: 0.1.0-beta.1
---

# FuckMP UI 组件库开发指南

`fuckmp-ui` 是专为 `fuckmp` 编译器打造的 Naive UI 风格原生微信小程序组件库，已 **100% 覆盖上游 Naive UI 全部可移植组件目录与官方 `llms.txt` 多导出子组件**，共提供 **129 个**独立按需导入组件（含 **24 个**零实例编译期内联容器：`NSpace`、`NFlex`、`NGrid`、`NGi`、`NButtonGroup`、`NBlockquote`、`NLayout`、`NLayoutHeader`、`NLayoutContent`、`NLayoutFooter`、`NInputGroup`、`NInputGroupLabel`、`NH1`..`NH6`、`NP`、`NA`、`NHr`、`NUl`、`NOl`、`NLi`）与 **5 个**编译期静态展开的组合式函数（`useMessage`、`useDialog`、`useNotification`、`useLoadingBar`、`useModal`）。所有组件均在 WebView 与 Skyline（`glass-easel`）双渲染引擎下零告警编译运行。

## 何时使用

- 在 `fuckmp` 小程序项目中选型、导入和组合 129 个 Naive UI 风格组件构建业务页面
- 把 Web 端 Naive UI 页面（含声明式 `<NTabs><NTabPane>`、`<NDrawer><NDrawerContent>`、`<NGrid><NFormItemGi>`、`themeOverrides.common` 与 `Typography` 排版组件）无缝迁移为微信小程序原生页面
- 实现表单校验（`NForm` + `NFormItem` / `NFormItemGi`）、无键盘弹跳验证码（`NInputOtp`）、树型选择/穿梭框/颜色选择、零竞态矢量二维码（`NQrCode`）、千行虚拟列表（`NVirtualList`）与五大命令式反馈（`useMessage` / `useDialog` / `useNotification` / `useLoadingBar` / `useModal`）
- 通过 `NConfigProvider`（`themeOverrides` 或快捷色值属性）定制亮暗主题与品牌色

## 任务路由表

| 任务场景 | 首选做法 | 深入参考资料 |
| --- | --- | --- |
| 查询全部 129 个组件的导入路径、`v-model` 通道名、编译模式及 8 个非可移植 Web 组件替代方案 | 一律使用 `fuckmp-ui/<kebab-name>` 深路径按需导入，核对具名 `v-model` 通道 | [129 组件速查与映射表](references/component-catalog.md) |
| 编写 `NForm` 表单校验、五大静态 Composable、`NVirtualList`、`NQrCode` 或自定义动效 | 复用经过编译门禁验证的标准模板，使用解构绑定静态 Composable 状态 | [表单、弹层与动效配方](references/forms-overlays-and-motion.md) |
| 处理自定义组件宿主宽度、Skyline 样式雷区、原生 `v-for` `:key`、单载荷 `defineEmits` 或零告警 `computed` | 遵循双引擎 WXSS 红线与 `fuckmp` 零降级脚本规范 | [双引擎与编译器避坑指南](references/wechat-skyline-gotchas.md) |

## 核心接入规范

### 1. 强制深路径按需导入（无聚合根包）

`fuckmp-ui` 不设全量根入口（避免小程序主包打入未使用的自定义组件），每个组件、公开类型和静态 Composable 均从独立子路径导入：

```ts
import NButton from 'fuckmp-ui/button'
import type { ButtonProps } from 'fuckmp-ui/button/types'
import { useMessage } from 'fuckmp-ui/message/composable'
import { useDialog } from 'fuckmp-ui/dialog/composable'
import { useNotification } from 'fuckmp-ui/notification/composable'
import { useLoadingBar } from 'fuckmp-ui/loading-bar/composable'
import { useModal } from 'fuckmp-ui/modal/composable'
```

### 2. 对齐 Naive UI 具名 `v-model` 通道

`fuckmp-ui` 保持与 Naive UI 一致的具名 `v-model` 通道：

- **`v-model:value`**：`NInput`、`NInputNumber`、`NInputOtp`、`NAutoComplete`、`NMention`、`NDynamicTags`、`NDynamicInput`、`NSwitch`、`NSelect`、`NPopselect`、`NCascader`、`NTreeSelect`、`NTransfer`、`NColorPicker`、`NDatePicker`、`NTimePicker`、`NRate`、`NSlider`、`NRadioGroup`、`NCheckboxGroup`、`NTabs`、`NMenu`、`NAnchor`、`NCalendar`
- **`v-model:checked`**：`NCheckbox`、`NRadio`、`NRadioButton`、`NTag`
- **`v-model:show`**：`NModal`、`NDialog`、`NDrawer`、`NActionSheet`、`NMessage`、`NNotification`、`NPopover`、`NTooltip`、`NPopconfirm`、`NPopselect`、`NDropdown`、`NBackTop`，以及底部弹层选择器的抽屉显隐
- **特定业务通道**：`v-model:file-list`（`NUpload`）、`v-model:page`（`NPagination`）、`v-model:current`（`NSteps`）、`v-model:current-index`（`NCarousel`）、`v-model:expanded-names`（`NCollapse`）、`v-model:expanded`（`NEllipsis`）、`v-model:collapsed`（`NLayoutSider`）、`v-model:expanded-keys`（`NTree` / `NMenu`）、`v-model:selected-keys` / `v-model:checked-keys`（`NTree`）

### 3. 布局与排版优先使用 24 个零实例内联组件

`NSpace`、`NFlex`、`NGrid` + `NGi`、`NButtonGroup`、`NBlockquote`、`NLayout` + `NLayoutHeader` / `NLayoutContent` / `NLayoutFooter`、`NInputGroup` + `NInputGroupLabel` 及 `NH1`..`NH6`、`NP`、`NA`、`NHr`、`NUl`、`NOl`、`NLi` 均声明 `<template fmp-mode="inline">`，编译期直接展开为原生节点，**0 个**自定义组件实例、**0 层**额外宿主包裹节点。

## 高频避坑清单

1. **同一页面同时最多展开一个 `<page-container>`**：`NModal`、`NDialog`（非 `inline`）、`NDrawer`、`NActionSheet`、`NSelect`、`NCascader`、`NTreeSelect`、`NColorPicker`、`NDatePicker`、`NTimePicker` 均基于微信原生 `<page-container>`。局部轻量浮层若需与模态框共存或避免遮罩抢占软键盘，请优先使用基于页内相对定位浮层的 `NPopover`、`NTooltip`、`NPopconfirm`、`NPopselect`、`NDropdown`、`NAutoComplete`、`NMention`。
2. **大数据列表优先选 `NVirtualList`，树结构用 `NTree` / `NTreeSelect` / `NMenu`**：将单页真实 WXML 节点控制在 `< 1,000` 以内，切勿手写自引用递归 SFC。
3. **自定义 `NGrid` 列数或间距时同步传给 `NGi` / `NFormItemGi`**：零实例栅格无隐式宽度猜测，`<NGrid :cols="12" :x-gap="12">` 需配对 `<NGi :cols="12" :x-gap="12" :span="6">` 或 `<NFormItemGi :cols="12" :x-gap="12" :span="6">`。
4. **遵循零告警脚本与模板规范**：`v-for` 的 `:key` 必须绑定遍历项的字段属性（如 `:key="item.id"`，勿绑循环下标 `:key="idx"`）；`defineEmits` 单事件单对象 payload；顶层响应式状态用 JSON 安全字面量初始化。详见 [双引擎与编译器避坑指南](references/wechat-skyline-gotchas.md)。
