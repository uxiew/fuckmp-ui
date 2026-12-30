# fuckmp-ui

面向原生微信小程序目标的 Vue 3 SFC 组件源码库（当前处于 `0.1.0-beta.x` 预发布协同演进阶段），由 [`fuckmp`](https://github.com/uxiew/fuckmp) 编译器直接编译为原生 WXML / WXSS / JS / JSON；不需要 Vue 渲染器，也不引用编译器的任何内部私有模块。

## 组件清单与按需导入（当前 62 个组件）

通过公开子路径按需导入 `fuckmp-ui/<组件名>`（命令式静态 composable 通过 `fuckmp-ui/<组件名>/composable` 导入）：

- **基础与布局（6）**：`button`、`config-provider`、`divider`（inline）、`gi`（inline）、`grid`（inline）、`space`（inline）
- **导航（8）**：`back-top`、`breadcrumb`、`breadcrumb-item`、`nav-bar`（适配 Skyline 自定义导航栏与胶囊安全区）、`pagination`、`step`、`steps`、`tabs`
- **表单（16）**：`cascader`、`checkbox`、`checkbox-group`、`date-picker`、`form`、`form-item`、`input`、`input-number`、`radio`、`radio-group`、`rate`、`select`、`slider`、`switch`、`time-picker`、`upload`
- **数据展示（21）**：`avatar`、`badge`、`calendar`、`card`、`carousel`、`collapse`、`collapse-item`、`data-table`、`descriptions`、`descriptions-item`、`ellipsis`、`empty`、`image`、`list`、`list-item`、`number-animation`、`statistic`、`tag`、`timeline`、`timeline-item`、`tree`
- **反馈（11）**：`action-sheet`、`alert`、`drawer`（四向 `<page-container>`）、`message`（含静态展开 `useMessage()`）、`modal`（原生 `<page-container>`）、`popover`（含暗色 Tooltip 形态）、`progress`、`result`、`skeleton`、`spin`、`watermark`

视觉与过渡动效对齐 Naive UI 默认主题（支持 `NConfigProvider` 亮暗主题与品牌色切换，WebView + Skyline `glass-easel` 双引擎同验），API 为小程序原生子集（非 Naive UI 的浏览器端完整替代品）。完整 API 目录见 [组件总览与 API 速查索引](docs/components.md)，动效机制与双引擎样式规范见 [Naive UI 视觉、动效与小程序双引擎适配规范](docs/naive-ui-parity-and-motion.md)，分波次组件扩充与编译器反向驱动计划详见 [协同演进路线图](docs/roadmap.md)。

- 组件导入示例：`import NButton from 'fuckmp-ui/button'`
- 公开类型导入：`import type { ButtonProps } from 'fuckmp-ui/button/types'`
- 静态组合式函数导入：`import { useMessage } from 'fuckmp-ui/message/composable'`
- 兼容编译器版本要求：`peerDependencies.fuckmp`（`>=0.1.0-beta.0 <1.0.0`）

每个组件目录的结构化 `README.md`、最小用法 `demo.md`、内置开放规范 `skills/fuckmp-ui/SKILL.md`、[组件总览索引](docs/components.md)、[视觉与动效适配规范](docs/naive-ui-parity-and-motion.md)、[UI 开发指南](docs/authoring.md) 与 [协同演进路线图](docs/roadmap.md) 随 npm 包发布；[可运行展示小程序源码](examples/ui-showcase/)位于本仓库内。

## AI 编码代理技能（Agent Skills）

`fuckmp` 与 `fuckmp-ui` 均随包内置符合开放规范（`agentskills.io`）的 `skills/` 目录，帮助大模型准确调用 62 个组件、遵守 `v-model` 通道契约并避开 Skyline 双引擎样式陷阱：

```bash
npx skills add uxiew/fuckmp
npx skills add uxiew/fuckmp-ui
```

安装 npm 依赖后也可直接从 `node_modules/fuckmp/skills/fuckmp/SKILL.md` 与 `node_modules/fuckmp-ui/skills/fuckmp-ui/SKILL.md` 发现并同步。

## 与 `fuckmp` 编译器的协同开发

Beta 开发阶段将 `fuckmp` 与 `fuckmp-ui` 并排放在同级目录（`../fuckmp` 与 `../fuckmp-ui`）：

1. 在 `../fuckmp` 构建（或启动监听 `pnpm build:watch`）生成最新编译器产物；
2. 在本仓库执行 `pnpm install`（`devDependencies.fuckmp` 通过 `link:../fuckmp` 实时软链同级编译器，零发包等待、零 `.cjs` 钩子）；
3. 一键执行全套校验与展示工程构建：

```bash
pnpm verify
```

`pnpm verify` 会依次运行生成物一致性校验（`check:generated`）、`vue-tsc` 类型检查（`type-check`）、ESLint 10 严格检查（`lint:check`）、`publint --strict` 导出契约校验（`check:exports`）、快照/运行时/文档/技能/展示页集成测试（`test`）以及展示小程序构建（`build:showcase`，产物位于 `examples/ui-showcase/dist`）。
