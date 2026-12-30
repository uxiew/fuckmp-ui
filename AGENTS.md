# AI 协作指南（fuckmp-ui）

## 项目定位与双仓协同

`fuckmp-ui`（`github:uxiew/fuckmp-ui`）是面向原生微信小程序目标的独立 Vue 3 SFC 组件源码库，与编译器仓库 [`fuckmp`](https://github.com/uxiew/fuckmp) 并行演进：

- **版本基线**：当前与 `fuckmp` 同步处于 `0.1.0-beta.x`（dogfood / beta 阶段，`publishConfig.tag = "beta"`），`peerDependencies.fuckmp` 为 `>=0.1.0-beta.0 <1.0.0`。
- **同级联调**：本地开发将两仓并排置于同级目录（`../fuckmp` 与 `../fuckmp-ui`），通过 `devDependencies.fuckmp = "link:../fuckmp"` 实时消费最新编译器构建产物；在 `../fuckmp` 执行 `pnpm test:linked-ui` 可一键反向回归本仓。
- **架构红线**：组件与展示页**只允许**通过 `fuckmp` 公开包入口编译和消费，严禁引用编译器内部路径；全仓强制 **Pure ESM**（`"type": "module"`，严禁 `.cjs`、`require()`、`__dirname`、`__filename`）。

## 必选技能与微信开发者工具联调规范

凡涉及 UI 组件渲染、交互回归、样式对齐、Skyline / `glass-easel` 兼容性或小程序原生行为排查，**必须优先加载并遵循以下两个技能**，禁止靠猜或仅凭单测快照宣布“UI 已验收”：

1. **`miniprogram-dev`**：原生微信小程序架构、生命周期、样式隔离、组件契约与分层验收准则。
2. **`wechatide-skill`（及子技能 `initializer` / `compiler` / `automator` / `debugger` / `simulator`）**：微信开发者工具 2.x 官方内置 CLI / MCP 工具链（命令入口 `wechatide -c <clientName> <toolName>`）。

### 联调通道优先级（严禁倒置）

1. **首选官方 `wechatide` CLI（非沙箱环境直接调用）**：
   ```bash
   # 1) 检查登录与服务状态（勿在受限沙箱内调用）
   wechatide -c <clientName> check_wechatide_status
   # 2) 打开构建产物窗口并切到目标页
   wechatide -c <clientName> open_project_window --project <临时副本绝对路径>
   wechatide -c <clientName> simulator_open_page --project <临时副本绝对路径> --page pages/button
   # 3) 断言节点、页面数据与交互方法，过滤 console 错误
   wechatide -c <clientName> automation_page_action --project <临时副本绝对路径> --action getData
   wechatide -c <clientName> automation_element_action --project <临时副本绝对路径> --selector .fmp-ui-button --action tap
   wechatide -c <clientName> get_simulator_console --project <临时副本绝对路径> --command "grep -i error"
   # 4) 仅在核查版式、间距、1px 边框、主题色或 Skyline 渲染差异时截图取证
   wechatide -c <clientName> simulator_screenshot --project <临时副本绝对路径>
   # 5) 验收结束关闭窗口并移除临时项目记录
   wechatide -c <clientName> close_project_window --project <临时副本绝对路径>
   wechatide -c <clientName> project_remove --project <临时副本绝对路径>
   ```
   > **提示**：在启用命令白名单的宿主（如 gld）中，可按需放行 `wechatide`（`gld set <workspace> allowed-commands+=wechatide`）直接调用。
2. **原生编译器静态门禁（`wcc` + `wcsc`）**：
   对 `examples/ui-showcase/dist` 全量 `.wxml` + `.wxs` 执行 `wcc -d`，全量 `.wxss` 执行 `wcsc -db`，必须满足**退出码 0、stderr 为空、输出字节非空、零 `data-v-*` 残留**。静态编译通过不等于模拟器运行通过。
3. **自动化回归套件（`pnpm test:devtools`）**：
   ```bash
   pnpm build:showcase
   FUCKMP_UI_DEVTOOLS_E2E=1 FUCKMP_UI_DEVTOOLS_APPID=<接口测试号AppID> pnpm test:devtools
   ```
   注意：微信开发者工具 2.x 自动化拒绝空 AppID 与 `touristappid`（报 `APPID_ERROR`），需通过 `wechatide -c <clientName> get_user_appids --type miniprogram` 选用测试号并通过环境变量注入到临时副本；`miniprogram-automator@0.13.0` 的 `page.$` 仅覆盖 WebView，Skyline 断言统一走 `wechatide` 官方工具。

### 隐私与产物完整性铁律

- **零隐私入库**：严禁把个人真实 AppID、微信昵称、`openid`、本机绝对路径或主机名写入源码、快照、文档或 commit。仓库内配置统一保持 `touristappid` 占位。
- **原样产物校验**：联调前后业务产物（`.js` / `.wxml` / `.wxss` / `.wxs` / 业务 `.json`）SHA-256 必须一致，严禁手改 `dist` 凑通过。

## 组件开发规范、Naive UI 动效对齐与已知原生边界

`fuckmp-ui` 内部代码逻辑无需与浏览器版 Naive UI 一致，但**对外展现的视觉 UI、过渡/关键帧动效（动效）以及可移植 Props / `v-model` / 插槽习惯必须最大程度对齐 [Naive UI](https://www.naiveui.com/en-US)**，保持用户心智连续性（完整规范见 [`docs/naive-ui-parity-and-motion.md`](docs/naive-ui-parity-and-motion.md)，全量目录见 [`docs/components.md`](docs/components.md)）：

| 维度 | 规范与微信小程序原生边界 |
| --- | --- |
| 目录、结构化文档与生成物 | 每个组件位于 `src/<name>/`（`Comp.vue`、`types.ts`、`Demo.vue`、`demo.json`、`README.md`、`demo.md`、`output.snap`，可选 `composable.ts`）。`README.md` 必须遵循统一五节结构（`## 导入`、`## 说明与视觉动效`、`## Props 与 v-model`、`## 事件与插槽`、`## 小程序适配与未支持 Web 属性`）并同步登记到 `docs/components.md`，由 `tests/docs-completeness.test.ts` 自动校验 100% 覆盖 `types.ts` 属性、模型、事件、插槽且零过期矛盾声明。变更后必须运行 `pnpm generate` 与 `pnpm verify`。 |
| 编译模式与原生性能 | 纯布局无状态组件用 `<template fmp-mode="inline">`（零组件实例、零额外 JS，如 `NSpace`、`NFlex`、`NGrid`/`NGi`、`NLayout` 系列、`NButtonGroup`、`NInputGroup` 系列与 `NBlockquote` 及 `NH1`..`NH6`、`NP`、`NA`、`NHr`、`NUl`、`NOl`、`NLi` 共 24 个容器）；有状态、`defineModel`、事件或 `provide/inject` 的组件用 `<template fmp-mode="native">`。按压与点击波纹（如 `NButton`）优先使用视图线程 `hover-class` + CSS `@keyframes`，做到 **0 次** `setData`。 |
| 动效完整性（严禁无过渡硬切） | 缓动统一采用 `--fmp-ui-bezier`（`cubic-bezier(0.4, 0, 0.2, 1)`）及进出场曲线；勾选/单选/徽标指示节点常驻做 `scale + opacity` 过渡；`NSwitch` 保留滑块位移与 `rubberBand` 按压拉宽；`NTabs` 与 `NCollapseItem` 通过 `useTemplateRef` 实测几何尺寸驱动平滑滑动条与高度展开；`NMessage` / `NAlert` / `NCard` 关闭采用两阶段 `closing` 退场关键帧后再卸载；弹层统一设 `<page-container :duration="240">` 且 `NModal` 中心面板带 `fadeInScaleUp`。 |
| 样式与主题变量 | 使用 `<style scoped fmp-css-vars="preserve">`，主题令牌统一走 `--fmp-ui-*`；块级占宽组件须显式声明 `:host { display: block; width: 100%; }`，按条件占宽的行内宿主组件（如 `<NButton block>`、`<NStep last>`）使用 `fmp-host-style-expr` 下沉宿主样式。 |
| 父子组件通信 | 组组件（`CheckboxGroup` / `RadioGroup` / `Collapse` / `Form` / `List` / `Steps`）使用静态 key 的 `provide` / `inject`（编译为原生 `relations`，支持三层及以上同步级联），注入侧只读、写回统一走提供方函数；中间组件自身模板内不跨 slot 透传关系。 |
| 浮层与命令式反馈 | 微信原生无 DOM 与 `Teleport`：`Modal` / `Dialog`（非 inline）/ `Drawer` / `ActionSheet` / `Select` / `Cascader` / `TreeSelect` / `ColorPicker` / `DatePicker` / `TimePicker` 基于微信原生 `<page-container>` 封装；锚定浮层（`Popover` / `Tooltip` / `Popconfirm` / `Popselect` / `Dropdown`）采用内联透明遮罩 + 两阶段退场；`Message` / `Dialog` / `Notification` / `LoadingBar` / `Modal` 提供 `fuckmp-ui/<name>/composable` 编译期静态组合式函数（`useMessage`、`useDialog`、`useNotification`、`useLoadingBar`、`useModal`），不走 `createApp` 动态挂载。 |
| Skyline（`glass-easel`）样式红线 | 严禁使用 `currentColor`（Skyline 边框回退黑色，改用显式 CSS 变量）；严禁 `border-radius: 50%` 搭配非均匀 `border-color`（圆环加载器统一采用双半圆 `overflow: hidden` 裁剪均匀四边色圆环）；严禁 CSS Grid `0fr -> 1fr`、多层逗号分隔 `box-shadow`、`inset: 0`、`pointer-events` 以及 `animation-fill-mode: none \| backwards`（统一用 `both` 或 `forwards`）；Skyline 不支持 `-webkit-background-clip: text`（由 `NGradientText` 运行时自动降级主色），且含 `<input>` 的超一屏页面须外包 `<scroll-view scroll-y type="list">` 防止视口偏移。 |
| 自主调研与交付自审 | 扩充或对齐组件时按需自动派发并行子代理与联网核查 Naive UI 及微信双引擎规范；完成编码后严格自审并执行 `pnpm verify` 与 `wcc`/`wcsc` 零 stderr 校验（文档日期统一 `YYYY-MM-DD`，不带时区后缀）。 |
