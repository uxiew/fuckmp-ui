# fuckmp-ui

面向原生微信小程序目标的 Vue 3 SFC 组件源码库（当前处于 `0.1.0-beta.x` 预发布协同演进阶段），由 [`fuckmp`](https://github.com/uxiew/fuckmp) 编译器直接编译为原生 WXML / WXSS / JS / JSON；不需要 Vue 渲染器，也不引用编译器的任何内部私有模块。

## 组件清单与按需导入（当前 129 个组件 + 5 个静态 Composable）

对标上游 Naive UI（`v2.45.3` 及官方 `llms.txt` 全量多导出子组件）全部可移植目录（覆盖 `src/components.ts` 中 `92 / 100` 个导出目录，仅剔除 8 个强绑定浏览器 DOM / KaTeX / 废弃旧版的非小程序组件目录），通过公开子路径按需导入 `fuckmp-ui/<组件名>`（命令式静态 composable 通过 `fuckmp-ui/<组件名>/composable` 导入）：

- **基础、排版与布局（33）**：`a`（inline）、`blockquote`（inline）、`button`、`button-group`（inline）、`config-provider`、`divider`、`flex`（inline）、`float-button`、`float-button-group`、`gi`（inline）、`gradient-text`、`grid`（inline）、`h1`..`h6`（inline）、`hr`（inline）、`icon`、`icon-wrapper`、`layout`（inline）、`layout-content`（inline）、`layout-footer`（inline）、`layout-header`（inline）、`layout-sider`、`li`（inline）、`ol`（inline）、`p`（inline）、`scrollbar`、`space`（inline）、`text`、`ul`（inline）
- **导航（15）**：`affix`、`anchor`、`anchor-link`、`back-top`、`breadcrumb`、`breadcrumb-item`、`dropdown`、`menu`、`nav-bar`、`page-header`、`pagination`、`step`、`steps`、`tab-pane`、`tabs`
- **表单与数据录入（28）**：`auto-complete`、`cascader`、`checkbox`、`checkbox-group`、`color-picker`、`date-picker`、`dynamic-input`、`dynamic-tags`、`form`、`form-item`、`form-item-gi`、`input`、`input-group`（inline）、`input-group-label`（inline）、`input-number`、`input-otp`、`mention`、`radio`、`radio-button`、`radio-group`、`rate`、`select`、`slider`、`switch`、`time-picker`、`transfer`、`tree-select`、`upload`
- **数据展示（35）**：`avatar`、`avatar-group`、`badge`、`calendar`、`card`、`carousel`、`code`、`collapse`、`collapse-item`、`collapse-transition`、`countdown`、`data-table`、`descriptions`、`descriptions-item`、`ellipsis`、`empty`、`heatmap`、`highlight`、`image`、`image-group`、`infinite-scroll`、`list`、`list-item`、`marquee`、`number-animation`、`qr-code`、`statistic`、`table`、`tag`、`thing`、`time`、`timeline`、`timeline-item`、`tree`、`virtual-list`
- **反馈与浮层（18）**：`action-sheet`、`alert`、`dialog`（含 `useDialog()`）、`drawer`、`drawer-content`、`loading-bar`（含 `useLoadingBar()`）、`message`（含 `useMessage()`）、`modal`（含 `useModal()`）、`notification`（含 `useNotification()`）、`popconfirm`、`popover`、`popselect`、`progress`、`result`、`skeleton`、`spin`、`tooltip`、`watermark`

视觉与过渡动效对齐 Naive UI 默认主题（支持 `NConfigProvider` `themeOverrides.common` 与亮暗主题切换，WebView + Skyline `glass-easel` 双引擎同验）。完整 API 目录与 8 个非可移植 Web 目录对照说明见 [组件总览与 API 速查索引](docs/components.md)，动效机制与双引擎样式规范见 [Naive UI 视觉、动效与小程序双引擎适配规范](docs/naive-ui-parity-and-motion.md)，分波次组件扩充与编译器反向驱动记录详见 [协同演进路线图](docs/roadmap.md)。

- 组件导入示例：`import NButton from 'fuckmp-ui/button'`
- 公开类型导入：`import type { ButtonProps } from 'fuckmp-ui/button/types'`
- 静态组合式函数导入：`import { useMessage } from 'fuckmp-ui/message/composable'`（同理支持 `dialog/composable`、`notification/composable`、`loading-bar/composable`、`modal/composable`）
- 大模型文档语料索引：[`llms.txt`](llms.txt) 与单文件全量语料 [`llms-full.txt`](llms-full.txt)（随 `pnpm generate` 自动生成并由 AST 门禁校验）
- 兼容编译器版本要求：`peerDependencies.fuckmp`（`>=0.1.0-beta.0 <1.0.0`）

每个组件目录的结构化 `README.md`、最小用法 `demo.md`、[`llms.txt`](llms.txt)、[`llms-full.txt`](llms-full.txt)、内置开放规范 `skills/fuckmp-ui/SKILL.md`、[组件总览索引](docs/components.md)、[视觉与动效适配规范](docs/naive-ui-parity-and-motion.md)、[UI 开发指南](docs/authoring.md) 与 [协同演进路线图](docs/roadmap.md) 随 npm 包发布；[可运行展示小程序源码](examples/ui-showcase/)位于本仓库内。

## AI 编码代理技能（Agent Skills）与 `llms.txt`

`fuckmp` 与 `fuckmp-ui` 均随包内置符合开放规范（`agentskills.io`）的 `skills/` 目录，并在 `fuckmp-ui` 根目录提供标准 [`llms.txt`](llms.txt) / [`llms-full.txt`](llms-full.txt)，帮助大模型准确调用全部 129 个组件与 5 个静态组合式函数、遵守具名 `v-model` 通道契约并避开 Skyline 双引擎样式陷阱：

```bash
npx skills add uxiew/fuckmp
npx skills add uxiew/fuckmp-ui
```

安装 npm 依赖后也可直接从 `node_modules/fuckmp/skills/fuckmp/SKILL.md`、`node_modules/fuckmp-ui/skills/fuckmp-ui/SKILL.md` 与 `node_modules/fuckmp-ui/llms.txt` 发现并同步。

## 与 `fuckmp` 编译器的协同开发

Beta 开发阶段将 `fuckmp` 与 `fuckmp-ui` 并排放在同级目录（`../fuckmp` 与 `../fuckmp-ui`）：

1. 在 `../fuckmp` 构建（或启动监听 `pnpm build:watch`）生成最新编译器产物；
2. 在本仓库执行 `pnpm install`（`devDependencies.fuckmp` 通过 `link:../fuckmp` 实时软链同级编译器，零发包等待、零 `.cjs` 钩子）；
3. 一键执行全套校验与展示工程构建：

```bash
pnpm verify
```

`pnpm verify` 会依次运行生成物一致性校验（`check:generated`）、`vue-tsc` 类型检查（`type-check`）、ESLint 10 严格检查（`lint:check`）、`publint --strict` 导出契约校验（`check:exports`）、快照/运行时/文档/技能/展示页集成测试（`test`）以及展示小程序构建（`build:showcase`，产物位于 `examples/ui-showcase/dist`）。
