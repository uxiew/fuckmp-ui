# fuckmp-ui

面向原生微信小程序目标的 Vue 3 SFC 组件源码库（当前处于 `0.1.0-beta.x` 预发布协同演进阶段），由 [`fuckmp`](https://github.com/uxiew/fuckmp) 编译器直接编译为原生 WXML / WXSS / JS / JSON；不需要 Vue 渲染器，也不引用编译器的任何内部私有模块。

## 组件清单与按需导入（当前 42 个组件）

通过公开子路径按需导入 `fuckmp-ui/<组件名>`（命令式静态 composable 通过 `fuckmp-ui/<组件名>/composable` 导入）：

- **基础与布局（3）**：`button`、`space`（inline）、`divider`（inline）
- **导航（5）**：`nav-bar`（适配 Skyline 自定义导航栏与胶囊安全区）、`pagination`、`steps`、`step`、`tabs`
- **表单（16）**：`cascader`、`checkbox`、`checkbox-group`、`date-picker`、`form`、`form-item`、`input`、`input-number`、`radio`、`radio-group`、`rate`、`select`、`slider`、`switch`、`time-picker`、`upload`
- **数据展示（9）**：`avatar`、`badge`、`card`、`collapse`、`collapse-item`、`empty`、`list`、`list-item`、`tag`
- **反馈（9）**：`action-sheet`、`alert`、`drawer`（四向 `<page-container>`）、`message`（含静态展开 `useMessage()`）、`modal`（原生 `<page-container>`）、`progress`、`result`、`skeleton`、`spin`

视觉对齐 Naive UI 默认浅色主题，API 为小程序原生子集（非 Naive UI 的浏览器端完整替代品）。分波次组件扩充与编译器反向驱动计划详见 [协同演进路线图](docs/roadmap.md)。

- 组件导入示例：`import NButton from 'fuckmp-ui/button'`
- 公开类型导入：`import type { ButtonProps } from 'fuckmp-ui/button/types'`
- 兼容编译器版本要求：`peerDependencies.fuckmp`（`>=0.1.0-beta.0 <1.0.0`）

每个组件目录的 README、最小用法、[UI 开发指南](docs/authoring.md) 与 [协同演进路线图](docs/roadmap.md) 随 npm 包发布；[可运行展示小程序源码](examples/ui-showcase/)位于本仓库内。

## 与 `fuckmp` 编译器的协同开发

Beta 开发阶段将 `fuckmp` 与 `fuckmp-ui` 并排放在同级目录（`../fuckmp` 与 `../fuckmp-ui`）：

1. 在 `../fuckmp` 构建（或启动监听 `pnpm build:watch`）生成最新编译器产物；
2. 在本仓库执行 `pnpm install`（`devDependencies.fuckmp` 通过 `link:../fuckmp` 实时软链同级编译器，零发包等待、零 `.cjs` 钩子）；
3. 一键执行全套校验与展示工程构建：

```bash
pnpm verify
```

`pnpm verify` 会依次运行生成物一致性校验（`check:generated`）、`vue-tsc` 类型检查（`type-check`）、ESLint 10 严格检查（`lint:check`）、`publint --strict` 导出契约校验（`check:exports`）、快照/运行时/展示页集成测试（`test`）以及展示小程序构建（`build:showcase`，产物位于 `examples/ui-showcase/dist`）。
