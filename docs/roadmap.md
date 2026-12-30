# FuckMP UI × FuckMP 协同演进路线图

更新日期：2026-12-30  
适用阶段：`0.1.0-beta.x`（Pre-1.0 Dogfooding 协同演进期）

## 1. 核心目标与协同原则

`fuckmp-ui` 既是对齐 Naive UI 设计语言与 API 习惯的微信小程序原生组件库，也是 `fuckmp` 编译器的真实压力测试场。双仓遵循**反向驱动（ Dogfooding Co-Evolution ）**原则：

1. **绝不在业务组件里用脏 Hack 掩盖编译器短板**：在实现 Naive UI 组件时暴露出的 Vue 3 语法缺口、宿主节点样式限制或 WXML/WXSS 语义差异，优先下沉为 `fuckmp` 编译器的通用静态编译能力，并补充编译器端到端回归测试。
2. **严守 Native-first 与零伪运行时底线**：不引入 VDOM、不模拟 `Teleport` / `createApp` 动态挂载。弹层统一映射至微信原生 `<page-container>` 或受控遮罩节点；跨层级组件通信（如 `CheckboxGroup`、`RadioGroup`、`Collapse`、`Form`）统一通过静态 `provide` / `inject` 编译为微信原生 `relations`。
3. **WebView 与 Skyline（`glass-easel`）双引擎同验**：所有组件必须同时通过 `wcc` / `wcsc` 静态编译、WebView 渲染交互以及 Skyline（`navigationStyle: "custom"`）真机/模拟器截图巡检，规避 Skyline 不支持的 CSS 特性（如非均匀边框色圆环、`*` 通配选择器等）。
4. **公开包边界零耦合**：`fuckmp-ui` 组件源码不导入任何 `fuckmp` 内部模块；展示页与测试仅通过 `fuckmp-ui/<name>` 公开导出子路径消费源码 SFC。

## 2. Naive UI → 微信小程序原生架构映射表

| Naive UI 能力域 | Web 端典型实现 | `fuckmp-ui` + `fuckmp` 原生映射方案 |
| :--- | :--- | :--- |
| 布局与零状态容器（`NSpace`、`NFlex`、`NGrid`/`NGi`、`NLayout`） | 运行时 VNode 包装 + Flex/Grid | `<template fmp-mode="inline">` 编译期零实例内联展开，不产生成本高昂的自定义组件节点 |
| 条件块级宿主（`<NButton block>`） | 直接作用在真实 `<button>` DOM | `<template fmp-mode="native" fmp-host-style="...">` 编译期将宿主布局样式下沉至调用点 `<n-button>` |
| 数值范围渲染（`NRate`、`NSkeleton`、`NPagination`） | `v-for="n in count"`（1..N） | `fuckmp` 识别 `Number` 类型 prop / `ref` / `computed` 与算术表达式，编译为 `wxsH.range(...)`（修正微信原生 `wx:for="{{number}}"` 0..N-1 偏差） |
| 组件元信息（`defineOptions({ name })`） | 运行时组件选项注册 | `fuckmp` 编译期静态擦除合法静态 `name` 与 `inheritAttrs`，仅对无法等价映射的动态选项产出明确降级诊断 |
| 组合式父子通信（`NCollapse`、`NCheckboxGroup`、`NForm`） | `provide` / `inject` 树查找 | 编译为微信原生 `Behavior` + `Component.relations`（`ancestor` / `descendant`）自动双向同步 |
| 模态框与抽屉（`NModal`、`NDrawer`、`NSelect` 弹层） | `<Teleport to="body">` + `Transition` | 微信原生 `<page-container>` 承载遮罩、圆角、滑入动画与物理返回键拦截 |
| 顶部导航适配（`NNavBar`） | 普通 Web sticky header | 读取状态栏安全区与右上角胶囊按钮尺寸（`wx.getWindowInfo` + `wx.getMenuButtonBoundingClientRect`），原生适配 Skyline `navigationStyle: "custom"` |
| 加载动效（`NButton` loading、`NSpin`、`NSkeleton`） | CSS `border-right-color: transparent` 或 SVG | 采用双引擎一致的内联 SVG Data URI / 渐变遮罩与标准 `@keyframes`，消除 Skyline 非均匀边框圆角方形退化 |

## 3. 分波次演进计划（Waves 0–4）

### Wave 0：基础闭环与双仓拆分基线（已完成 · 18 个组件）

- **组件范围（18）**：
  - 基础 / 布局：`NButton`、`NSpace`（inline）、`NDivider`（inline）
  - 表单：`NInput`、`NCheckbox`、`NCheckboxGroup`、`NRadio`、`NRadioGroup`、`NSwitch`
  - 数据展示：`NAvatar`、`NBadge`、`NCard`、`NEmpty`、`NTag`
  - 反馈 / 导航：`NAlert`、`NProgress`、`NSpin`、`NTabs`
- **双仓基础设施**：独立 `fuckmp-ui` 仓库、纯 ESM 构建脚本、生成器契约（`Demo.vue` `data-demo-source` 片段提取）、Node 沙箱运行时测试与微信开发者工具 WebView + Skyline 自动化验收套件。

### Wave 1：核心交互扩充与首批编译器反向增强（已完成 · 新增 7 个组件目录 → 共 25 个组件）

- **反向驱动 `fuckmp` 编译器增强**：
  1. **动态数值范围 `v-for` 原生降级**：扩展 `transformVueTemplateForNode` 与 `helpers.wxs` `wxsH.range()`，使 `Number` prop、`ref<number>`、数值型 `computed` 及算术表达式在 WXML 中保持 Vue `1..N` 语义并对 `<= 0` / 非整数安全兜底。
  2. **`defineOptions({ name })` 静态擦除**：允许组件声明标准 Vue 3 `defineOptions({ name: 'NRate' })`（可与 `inheritAttrs: boolean` 组合）而不触发误报降级警告。
  3. **自定义组件声明式宿主样式 `fmp-host-style` / `fmp-host-style-expr`**：支持在 `<template fmp-mode="native">` 声明基于组件 props 的宿主节点样式，在调用方编译期静态求值或降级为 `<n-* style="{{...}}">` 表达式，彻底解决 `<NButton block>` 在 `align-items: flex-start` 纵向弹性容器中的宽度收缩问题。
  4. **`defineProps<T>()` 跨目录多跳 `import type` / re-export 联合类型递归展开**：升级 `type-reference-resolver`，确保 `collapse-item/types.ts` 跨目录引用 `../collapse/types.ts` 的 `string | number` 联合类型准确编译为 `type: null`（而非未展开 `TSTypeReference` 误落入 `Object`）。
- **Skyline 视觉缺陷修复**：
  1. `NButton` 启用 `fmp-host-style-expr` 支持 `block` 满宽宿主，并将 `.fmp-ui-button__spinner` 升级为均匀边框色双圆裁剪圆弧旋转环。
  2. `NSpin` 将 `.fmp-ui-spin__icon` 升级为均匀边框色双圆裁剪圆弧旋转环，消除 Skyline 下的方形边框退化。
  3. `NNavBar` 在 `capsulePadding === false` 内嵌导航条场景下动态切换对称标题安全边距，避免标题过早省略截断。
- **新增 Naive UI 组件（7 个目录）**：
  1. `nav-bar`（`NNavBar`，导航）：适配 Skyline 自定义导航栏与胶囊避让，支持 `title`、`backText`、`showBack`、`bordered`、`safeAreaInsetTop`、`#left` / `#right` 插槽及 `back` 事件。
  2. `rate`（`NRate`，表单）：星级评分，支持 `v-model:value`、`count`、`size`、`readonly`、`disabled`、`clearable`、`color`，直接验证动态数值 `v-for` 与 `defineOptions({ name })`。
  3. `input-number`（`NInputNumber`，表单）：数字步进输入框，支持 `v-model:value`、`min`、`max`、`step`、`precision`、`size`、`disabled`、`readonly`、`showButton`、`placeholder` 与浮点精度规整。
  4. `collapse` + `collapse-item`（`NCollapse` + `NCollapseItem`，数据展示）：手风琴与多面板折叠容器，支持 `v-model:expanded-names`、`accordion`、`disabled`、`bordered`、`#header-extra` 插槽，基于静态 `provide` / `inject` 原生 `relations` 联动。
  5. `modal`（`NModal`，反馈）：受控弹窗，基于微信原生 `<page-container>` 实现 `preset="dialog" | "card"`、`v-model:show`、`title`、`content`、`closable`、`maskClosable`、`positiveText`、`negativeText`、`position` 与 `#header` / `#footer` / `#action` 插槽。
  6. `skeleton`（`NSkeleton`，反馈）：骨架屏占位，支持 `text`、`repeat`、`round`、`circle`、`sharp`、`animated`、`width`、`height`，验证动态 `v-for="n in props.repeat"` 与闪烁动画。

### Wave 2：表单校验体系、选择器与抽屉容器（已完成 · 新增 8 个组件 → 共 33 个组件）

- **反向驱动 `fuckmp` 编译器增强**：
  1. **三层及以上原生 `relations` 级联同步广播与防环保护**：扩展 `refreshInjects` 与 `createComponent` 提供方 `setData` / `_setComputedData` 写入钩子，确保 `NForm` → `NFormItem` → `NInput` / `NSelect` / `NSlider` / `NInputNumber` / `NRate` 跨三层组件不论正序或逆序关联，均能同步无延迟传递 `disabled`、`size` 与校验 `status`。
  2. **`provide(key, { ... })` 对象字面量内联 `toRef(props, 'key', default?)` 与响应式成员自动提升**：升级 `hoistInlineProvides` 与 `readProvideMembers`，允许在 `provide` 对象字面量中直接书写 `toRef(props, 'model')`、`props.key`、`computed(...)`、`ref(...)` 及 `toRef(state, 'key')` 并自动区分只读 `ref` 成员与值快照成员。
  3. **`<script setup>` 顶层函数一等值传递自动绑定实例 `this`**：升级 `lowerMacroReferences`，在生命周期钩子（如 `onMounted` 向 `NForm` 注册 `{ runValidate, clearValidate }`）与方法体内将非直接调用的函数标识符重写为 `this.<fn>.bind(this)`，彻底消除跨组件回调注册时的未定义作用域错误。
  4. **强类型 `useTemplateRef<FormInst>('formRef')` + `defineExpose({ validate, restoreValidation })` 端到端闭环验证**：基于 `wx://component-export` 支持页面与父组件异步 `await formRef.value?.validate()` 获取结构化校验结果。
- **已交付组件（8 个目录）与存量表单控件升级**：
  - 表单：`NForm`、`NFormItem`（同步/异步规则校验，`disabled` / `size` / `status` 自动下发至升级后的 `NInput`、`NInputNumber`、`NRate` 以及新组件 `NSelect`、`NSlider`）、`NSelect`（单选/多选 `<page-container>` 底部弹层选择器）、`NSlider`（封装原生 `<slider>` 跟手数值徽标）
  - 反馈 / 展示：`NDrawer`（四向 `<page-container>` 抽屉）、`NResult`（Skyline 兼容纯填充圆章状态结果页）、`NList`、`NListItem`（`provide` / `inject` 原生 `relations` 分割线与点击态联动）

### Wave 3：复杂数据录入、分页步骤与命令式反馈（已完成 · 新增 9 个组件 → 共 42 个组件）

- **反向驱动 `fuckmp` 编译器增强**：
  1. **跨包 `fuckmp` 生态源码静态 composable 内联展开（含 TypeScript 类型擦除与标量默认参数）**：升级 `script-composable-resolver` 与 `script-composable-utils`，自动解析声明了 `peerDependencies.fuckmp` / `dependencies.fuckmp` 或 `"fuckmp"` 导出条件的三方包静态 composable（如 `fuckmp-ui/message/composable` 的 `useMessage(defaultDuration = 2200)`），安全放行 `setTimeout` / `clearTimeout` / `Date` 定时器与标量全局对象，在内联展开阶段自动忽略并擦除 TypeScript `import type` 与泛型/参数类型注解，并继续精确拦截非 `fuckmp` Web 生态 composable。
  2. **模板安全数组/字符串方法链式 WXS 静态降级（零正则纯 ES5）**：新增 `wxml-method-lowering`，将模板中的 `.includes`、`.indexOf`、`.toString`、`.startsWith`、`.endsWith`、`.slice`、`.join` 与 `.trim`（含 `selectedLabels.join(separatorText)`、`item.name.trim().slice(-12)` 等多级链式调用）自底向上编译至 `helpers.wxs`，且保证 `helpers.wxs` 不含任何被微信 `wcc` 拒绝的正则字面量。
  3. **连字符微信原生组件识别修正与 `<picker-view v-model>` 原生双向绑定**：修复 `isCustomComponentTag` 将连字符原生标签误判为自定义组件的问题，并将 `picker-view` 纳入 `nativeChangeModelTags` 与 `_handlePicker` `bindchange` 路由，原生支持多列滚轮索引数组双向同步。
- **已交付组件（9 个目录）**：
  - 表单：`NDatePicker`、`NTimePicker`（基于 `<picker-view v-model="pickerIndices">` 多列滚轮联动与闰年自适应，联动 `NFormItem` 校验）、`NCascader`（多级面包屑 `<page-container>` 级联选择器 + 模板 `selectedLabels.join(separatorText)` WXS 降级）、`NUpload`（封装 `wx.chooseMedia`、上传进度、失败态、`wx.previewImage` 大图预览与删除 + 模板 `item.name.trim().slice(-12)` 链式 WXS 降级）
  - 导航 / 反馈：`NSteps`、`NStep`（基于静态 `provide` / `inject` 原生 `relations` 与 `fmp-host-style-expr` 末项弹性宽度自适应）、`NPagination`（总页数或总条数换算、省略号窗口折叠与精简模式）、`NActionSheet`（对标 Naive `NDropdown` 移动端底部动作面板）
  - 命令式反馈组合：`NMessage` 受控顶部胶囊宿主 + `fuckmp-ui/message/composable` 静态 `useMessage()`（单调序号防竞态自动关闭，可选 `nativeToast` 联动 `wx.showToast`）

### Wave 4：主题系统、双引擎栅格、高性能树表日历与 Agent Skills（已完成 · 新增 20 个组件 → 共 62 个组件）

- **反向驱动 `fuckmp` 编译器与工具链增强**：
  1. **原生级 `setData` 路径快路径与基准门禁**：O(1) 顶层扁平键解析（零每拍正则分配）、2048 容量嵌套路径缓存、`toNativeSetupData` 基础类型惰性跳过 `WeakSet` 分配，配套 `tests/e2e/performance-benchmark.test.ts` 5,000 次变更亚秒吞吐基准。
  2. **宿主样式 `:fmp-host-style` 与内联 SFC 算术/比较/模板字面量编译期折叠**：扩展 `compiler-host-style.ts`（含 `<template>` 引号内 `>` 安全解析、`-` / `/` / `%` / 比较 / 一元符号 / `TemplateLiteral` 静态折叠与 ES5 拼接降级）及 `sfc-inline.ts`、`wxml-binding-normalization.ts`，使 `<NGi :span="12" :cols="24">` 与 `<NDescriptionsItem :span="2" :cols="2">` 编译期直接折叠为纯静态百分比 `style`（零 WXS 开销）。
  3. **开放规范 Agent Skills 与 AI 原生脚手架**：双仓均内置符合 `agentskills.io` 开放规范的 `skills/fuckmp` 与 `skills/fuckmp-ui`（随 npm `"files"` 发布，并带 AST / 组件目录 100% 反漂移测试），`fuckmp create` 自动生成项目级 `AGENTS.md`。
- **已交付组件（20 个目录，总计 62 个组件）**：
  - 全局配置与布局（3）：`NConfigProvider`（亮暗双主题 `--fmp-ui-*` CSS 变量与上下文下发）、`NGrid` + `NGi`（`fmp-mode="inline"` 零实例双引擎百分比栅格）
  - 导航（3）：`NBreadcrumb` + `NBreadcrumbItem`（原生 `relations` 分隔符同步与 `hover-class` 按压反馈）、`NBackTop`（常驻缩放浮现，兼容 `wx.pageScrollTo` 与 Skyline `<scroll-view>`）
  - 数据展示（12）：`NCarousel`（原生 `<swiper>` + `16px -> 24px` 胶囊指示条过渡）、`NImage`（渐显加载、失败回退与 `wx.previewImage` 预览）、`NDescriptions` + `NDescriptionsItem`（`:fmp-host-style` 跨列详情表）、`NStatistic` + `NNumberAnimation`（五次缓出数字滚动与确定性千分位）、`NTimeline` + `NTimelineItem`（纵向/横向语义圆环时间线）、`NEllipsis`（`<text :max-lines>` 双引擎省略与点击展开）、`NDataTable`（`<scroll-view scroll-x>` 双引擎数据表格）、`NTree`（单层拍平零递归树形控件，支持搜索与复选）、`NCalendar`（纯算术 42 格双引擎交互月历）
  - 反馈（2）：`NPopover`（同时覆盖亮色 Popover 与 `theme="dark"` Tooltip 两阶段渐隐气泡）、`NWatermark`（`z-index` 底层防遮挡旋转矩阵水印）

### Wave 5 & Wave 6：上游 Naive UI 可移植目录 100% 全覆盖（已完成 · 新增 52 个组件 + 3 个静态 Composable → 共 114 个组件）

- **上游源码全量盘点基线（`tusen-ai/naive-ui` `v2.45.3`）**：
  - 上游 `src/components.ts` 共导出 `100` 个组件目录（其余 9 个为 `_internal`、`_mixins`、`_styles`、`locales`、`themes`、`theme-editor` 等内部或 Web 调试目录）。
  - 剔除 8 个强依赖浏览器 DOM / KaTeX 或上游已废弃的目录（`discrete`、`element`、`global-style`、`equation`、`legacy-grid`、`legacy-transfer`、`log`、`split`）后，其余 **92 个可移植组件目录已 100% 落地**，连同细分子组件与小程序原生导航组件共计 **114 个独立按需导入组件（116 个展示路由）**。
- **关键架构突破与双引擎边界治理**：
  1. **12 个零实例内联布局/排版容器（`fmp-mode="inline"`）**：新增 `NFlex`、`NButtonGroup`、`NBlockquote`、`NLayout`、`NLayoutHeader`、`NLayoutContent`、`NLayoutFooter`、`NInputGroup`、`NInputGroupLabel`（连同既有 `NSpace`、`NGrid`、`NGi` 共 12 个纯零实例容器），编译期直接展开为原生 `<view>`，不产生任何自定义组件注册开销。
  2. **4 大命令式反馈 Composable 体系收齐**：在 `useMessage()` 基础上新增 `useDialog()`（`fuckmp-ui/dialog/composable`）、`useNotification()`（`fuckmp-ui/notification/composable`）与 `useLoadingBar()`（`fuckmp-ui/loading-bar/composable`），全部走编译期静态内联与单调递增序号（`notifySeq` / `barSeq`）防竞态定时器回收。
  3. **真机零痛点高阶控件**：`NQrCode` 纯 TS 实现标准 ISO/IEC 18004 Byte 模式（Version 1–6 `GF(256)` Reed-Solomon 纠错）游程压缩单 `<image>` 矢量 SVG（零 `<canvas type="2d">` 异步竞态与层级穿透）；`NInputOtp` 采用单透明 `<input>` 驱动多格视觉单元（真机零软键盘反复弹跳）；`NVirtualList` 跨行节流视口切片（2,000 行仅挂载 ~11 个真实节点）；`NGradientText` 自动检测 Skyline 优雅降级实色（规避 Skyline 不支持 `background-clip: text` 导致透明隐形）。

### Wave 7：对照官方 Naive UI `llms.txt` 全量多导出补齐、反向驱动编译器升级与本库 `llms.txt` 生成（已完成 · 新增 15 个子组件 + 第 5 个静态 Composable → 共 129 个组件）

- **反向驱动 `fuckmp` 编译器与薄运行时增强**：
  1. **组件级静态 `const slots = useSlots()` 原生插槽存在性降级**：在 `<script setup>`（`computed` 与方法体）及 `<template>` 条件中将静态 `slots.header`、`slots['header-extra']` 统一编译为 `fmpSlotPresence` 属性与 `observers.fmpSlotPresence` 自动重算，在零虚拟 DOM 前提下彻底消除 `NCard`、`NModal`、`NDrawer`、`NInput`、`NFormItem` 未传插槽时的空包裹 `<view>` 幽灵留白；对 VNode 调用 `slots.x()`、动态下标与页面级误用给出明确行号编译期诊断。
  2. **`fmp-mode="inline"` 动态 `:class` 数组叠加合并、编译期 `$slots.<name>` 静态折叠与完整排版标签支持**：修复调用方与内联组件同时声明动态 `:class` 时的覆盖丢失问题（自动合并为 `[ownExpr, callerExpr]`），支持在内联模板中直接书写 `v-if="$slots.prefix"` 编译期折叠，并补齐 `h4..h6`、`ul`、`ol`、`li`、`hr`、`a`、`navigator` 标签白名单。
  3. **`useId()` 跨目录确定性哈希**：剥离宿主机或临时构建目录绝对路径前缀，确保不同构建根目录产出完全一致的稳定 ID 前缀且零宿主机路径耦合。
- **新增 15 个官方多导出子组件、第 5 个静态 Composable 与核心控件升级（总计 129 个组件 / 131 个展示路由 / 24 个零实例内联容器 / 5 个静态 Composable）**：
  1. **五大命令式反馈收官**：新增 `fuckmp-ui/modal/composable` 静态 `useModal()`（`create`、`closeModal`、`destroyAll`），收齐 Naive UI Discrete / Composable 全部 5 条反馈通道。
  2. **有状态声明式子组件（3）**：`NTabPane`（`tab-pane`，支持 `<NTabs><NTabPane>` 声明式注册与 `displayDirective: 'if' | 'show' | 'show:lazy'`）、`NDrawerContent`（`drawer-content`，标准三段式抽屉容器并联动 `closeDrawer`）、`NFormItemGi`（`form-item-gi`，`fmp-host-style-expr` 24 列栅格占宽 + 单实例表单项校验）。
  3. **零实例 `Typography` 排版套件（12 个 `fmp-mode="inline"`）**：`NH1`..`NH6`（`prefix="bar"` 语义竖条与 `px` 绝对字号）、`NP`、`NA`（映射原生 `<navigator>`）、`NHr`、`NUl`、`NOl`、`NLi`。
  4. **核心高频组件对齐升级**：`NConfigProvider` 支持 `themeOverrides.common` 与 `theme: null | { name: 'dark' }`；`NProgress` 新增纯 CSS `conic-gradient` 双引擎 `type="circle" | "dashboard"`；`NForm` + `NFormItem` 支持 `validator`、`type: 'email' | 'url'`、`len`、`whitespace`、`level: 'warning'` 与 `formItemRef.validate()`；`NInput` 支持 `showPasswordOn`、`rows`、`autosize`、`defaultValue`、`loading` 与 `defineExpose({ focus, blur, clear })`；`NSelect` 支持 `filterable` 即时搜索与 `maxTagCount` 多选折叠；`NCard` 支持 `segmented`、`hoverable` 与 `useSlots()` 空槽零留白。
  5. **自动生成 `llms.txt` 与 `llms-full.txt`**：由 `scripts/generate.mjs` 从真实组件 AST 与五节 `README.md` 生成并纳入 `pnpm check:generated` 与 `tests/docs-completeness.test.ts` 反漂移门禁。

## 4. 每波次统一验收门禁

每次合入新组件或编译器改动前，双仓必须全部通过以下检查：

1. **`fuckmp` 编译器门禁**：`pnpm build`、`pnpm type-check`、`pnpm lint:check`、`pnpm check:exports`、`pnpm test:run`（V8 四项覆盖率均 `>= 80%`）以及 `pnpm test:linked-ui`。
2. **`fuckmp-ui` 组件库门禁**：`pnpm generate`、`pnpm verify`（含 `check:generated`、`vue-tsc --noEmit`、`eslint --max-warnings=0`、`publint --strict`、快照测试、原生沙箱运行时测试、架构解耦边界测试及 `ui-showcase` 完整编译）。
3. **微信开发者工具双引擎实机/模拟器门禁**：`wcc` / `wcsc` 零错误编译，WebView 与 Skyline（`glass-easel`）全路由零控制台报错及关键交互截图核验。
