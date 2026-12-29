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

## 组件开发规范与已知原生边界

| 维度 | 规范与微信小程序原生边界 |
| --- | --- |
| 目录与生成物 | 每个组件位于 `src/<name>/`（`Comp.vue`、`types.ts`、`Demo.vue`、`demo.json`、`README.md`、`demo.md`、`output.snap`）。变更后必须运行 `pnpm generate` 与 `pnpm verify`。 |
| 编译模式 | 纯布局无状态组件用 `<template fmp-mode="inline">`（零组件实例，如 `Space`）；有状态、`defineModel`、事件或 `provide/inject` 的组件用 `<template fmp-mode="native">`。 |
| 样式与主题变量 | 使用 `<style scoped fmp-css-vars="preserve">`，主题令牌统一走 `--fmp-ui-*`；块级占宽组件须显式声明 `:host { display: block; width: 100%; }`（注意：行内组件如 `Button` 在 `align-items: flex-start` 弹性容器内开启 `block` 时，宿主 `<n-button>` 仍受父级 flex-item 收缩约束，调用处或容器应使用 `stretch` / 块级包裹）。 |
| 父子组件通信 | 组组件（`CheckboxGroup` / `RadioGroup`，以及后续 `Form` / `Collapse` / `Tabs`）使用静态 key 的 `provide` / `inject`（编译为原生 `relations`），注入侧只读、写回统一走提供方函数；中间组件自身模板内不跨 slot 透传关系。 |
| 浮层与函数式组件 | 微信原生无 DOM 与 `Teleport`：`Modal` / `Drawer` / `ActionSheet` / `Picker` 优先基于微信原生 `<page-container>` 或页面根部受控组件封装；`Toast` / `Dialog` / `Message` 优先封装 `wx.showToast` / `wx.showModal` 或提供受控宿主组件 + 本地静态可展开 composable，不走 `createApp` 动态挂载。 |
| Skyline 兼容约束 | Skyline 页面要求 `window.navigationStyle: "custom"`（需配套自定义导航栏组件）与显式 `<scroll-view type="list" scroll-y>`；Skyline WXSS 中四边异色（如 `border-right-color: transparent`）叠加 `border-radius: 50%` 会退化为直角折线，圆环动画在 Skyline 下应优先用渐变遮罩、双半圆或 SVG data URI。 |
