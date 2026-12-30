# 双引擎与编译器避坑指南（FuckMP UI）

## 目录

- [零编译器告警的三条脚本黄金法则](#零编译器告警的三条脚本黄金法则)
- [WebView 与 Skyline 双引擎样式铁律](#webview-与-skyline-双引擎样式铁律)
- [自定义组件宿主节点宽度与合并策略](#自定义组件宿主节点宽度与合并策略)
- [原生容器与节点预算边界](#原生容器与节点预算边界)

## 零编译器告警的三条脚本黄金法则

`fuckmp` 对无法完全等价静态映射的脚本写法会给出精确行号降级告警。编写组件或业务页面时遵守以下三条法则可保持 **0 errors、0 warnings**：

1. **`defineEmits` 每个事件仅传递单个 payload**：
   - 微信小程序底层 `this.triggerEvent(name, detail)` 只支持一个 `detail` 参数。
   - 错误：`emit('rowClick', row, rowIndex)`（会触发多参数合并降级告警）。
   - 正确：`emit('rowClick', { row, rowIndex })` 或 `emit('select', keys)`。
2. **`ref()` 初始值使用字面量，依赖 `props` 的初始状态放在 `watch(..., { immediate: true })` 或 `onMounted`**：
   - 微信 `Component({ data: { ... } })` 在组件注册阶段求值初始 `data`，此时实例 `properties` 尚未注入。
   - 错误：`const rendered = ref(Boolean(show.value))`（会触发省略非常量初始化告警）。
   - 正确：`const rendered = ref(false)`，再配合 `watch(() => show.value, val => { ... }, { immediate: true })`。
3. **`computed(() => ...)` 内部保持自包含依赖表达式**：
   - 避免在 `computed` 回调内调用文件顶层自定义辅助函数、模块级非常量数组或 `new Date()` / `Number(...)` / `String(...)` 包装构造器，以便编译器静态提取精确的响应式依赖图。
   - 将简单数值转换写为 `Math.floor(count || 0)`，将字符串转换写为模板字符串 `` `${val}` ``，并将小型映射表放在 `computed` 函数体内部。

## WebView 与 Skyline 双引擎样式铁律

1. **严禁 `currentColor`**：Skyline 下 `border-color: currentColor` 会渲染为纯黑 `#000000`，统一改用显式色值或 `--fmp-ui-*` 变量。
2. **严禁 `display: grid` 与圆角异色旋转边框**：多列网格使用 `NGrid` + `NGi` 或百分比 Flex（如 `NCalendar` 的 `14.2857%`）；加载旋转圈统一使用 `overflow: hidden` 半圆裁剪 + 同色圆环。
3. **省略号必须落在 `<text>` 节点上**：Skyline 的 `text-overflow: ellipsis` 对 `<view>` 无效；使用 `NEllipsis` 或直接在 `<text :max-lines="1">` 上设置省略样式。
4. **严禁在 WXSS 中写 `pointer-events`、`inset: 0` 或多层逗号 `box-shadow`**：
   - 背景装饰层或水印通过 `z-index: 0` 置于内容层 `z-index: 1` 下方实现不遮挡点击（见 `NWatermark`）。
   - `inset: 0` 展开为 `top: 0; right: 0; bottom: 0; left: 0;`。
   - 关键帧 `animation-fill-mode` 统一使用 `both` 或 `forwards`（Skyline 不支持 `none` / `backwards`）。

## 自定义组件宿主节点宽度与合并策略

- 微信小程序中每个 `fmp-mode="native"` 组件在父级 WXML 中都会生成 `<n-xxx>` 宿主标签。
- 全宽块级组件在 WXSS 中声明 `:host { display: block; width: 100%; }`。
- 需要按调用点属性决定宿主尺寸的组件（如 `<NButton block>`、`<NStep last>`、`<NDescriptionsItem :span="2" :cols="2">`），在根 `<template>` 上使用 `:fmp-host-style="..."`，由编译器在调用点静态折叠或降级为合法 WXML 样式。

## 原生容器与节点预算边界

- **同屏单 `<page-container>` 限制**：`NModal`、`NDrawer`、`NActionSheet`、`NSelect`、`NCascader`、`NDatePicker`、`NTimePicker` 的弹出层基于微信原生 `<page-container>`，同一时刻请只打开其中一个弹层。
- **`<swiper>` 直接子元素约束**：微信 `<swiper>` 的直接子节点只能是 `<swiper-item>`，自定义轮播优先使用 `NCarousel` 的 `slides` 数据驱动。
- **单页 `< 1,000` 节点预算**：大数据树形结构使用单层拍平的 `NTree`，长表格开启 `NDataTable` 的 `maxHeight` 或配合 `NPagination` 分页加载。
