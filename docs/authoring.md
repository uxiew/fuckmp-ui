# UI 组件开发指南

## 包边界与双仓协同

`fuckmp-ui` 是独立维护和发布的 Vue 3 SFC 源码包（仓库 `github:uxiew/fuckmp-ui`）。所有测试与展示页仅调用 `fuckmp` 公开包入口，组件源码绝不访问编译器内部目录；编译器通过通用包 SFC 解析器处理 `exports` 子路径，不硬编码本库路径。

开发期间将 `fuckmp` 与 `fuckmp-ui` 并排置于同级目录（`../fuckmp`），`devDependencies` 通过 `"fuckmp": "link:../fuckmp"` 实时消费本地编译产物；在 `../fuckmp` 中执行 `pnpm test:linked-ui` 也可反向触发本仓库的完整回归门禁。

每个 `src/<name>/` 目录包含：

- `Comp.vue`：组件入口，使用 Vue 3 `<script setup lang="ts">`。
- `types.ts`：props 和公开类型，通过 `fuckmp-ui/<name>/types` 做类型导入。
- `README.md` 和 `demo.md`：统一结构化 API 文档与最小用法（包含 `## 导入`、`## 说明与视觉动效`、`## Props 与 v-model`、`## 事件与插槽`、`## 小程序适配与未支持 Web 属性` 五节，并附 `./demo.md` 与展示页链接；由 `tests/docs-completeness.test.ts` 自动校验所有 `types.ts` 属性、模型、事件、插槽均已覆盖且无与「未支持的 Naive UI props」自相矛盾的过期声明）。视觉令牌、缓动曲线与 Skyline 安全样式红线详见 [Naive UI 视觉、动效与小程序双引擎适配规范](./naive-ui-parity-and-motion.md)，全组件清单见 [组件总览索引](./components.md)。
- `Demo.vue` 和 `demo.json`：可运行示例、标题和分类（`basic`、`layout`、`form`、`display`、`feedback` 或 `navigation`）。在真实示例元素上标记一次 `data-demo-source`，生成器从该元素提取代码片段，不另写字符串。示例通过公开包名导入组件；组件标签采用 `N` 加目录名的 PascalCase（如 `checkbox-group` 对应 `NCheckboxGroup`）。
- `output.snap`：原生 WXML、WXSS、JSON 和相关 JS 契约，由 `tests/native-output.test.ts` 验证。使用 `pnpm test -- --update` 更新并审查快照。

新增或修改组件示例后运行 `pnpm generate` 自动同步 `package.json` 的 `exports` 表、`llms.txt` / `llms-full.txt` 以及 `examples/ui-showcase/` 页面与标题；提交前通过 `pnpm check:generated` 检查生成物一致性。

以 `fmp-ui-<name>` 命名根类，使用 `--` 和 `__` 区分状态和内部节点。用 `<style scoped fmp-css-vars="preserve">` 保留运行时 CSS 变量及其默认值，例如 `var(--fmp-ui-primary-color, #18a058)`。默认浅色对齐 Naive UI：主色 `#18a058`、信息 `#2080f0`、警告 `#f0a020`、错误 `#d03050`、圆角 `3px`、中号控件高度 `34px`、正文字号 `14px`。自定义属性须对使用处可见；不能假定页面样式自动穿透隔离组件。

CSS 中的 `px` 默认原样保留，表示逻辑像素，不是单个物理像素。如需随屏宽缩放，可直接写 `rpx`，或在 `vue3mp.config.json` 中设置 `"css": { "pxToRpx": true }`，恢复样式表中 `1px → 2rpx` 的转换。

## 原生优先

- **内联：** 例如 `NSpace`、`NFlex`、`NGrid`/`NGi`、`NLayout` 系列、`NButtonGroup`、`NInputGroup` 系列与 `NBlockquote`与 `NH1`..`NH6`、`NP`、`NA`、`NHr`、`NUl`、`NOl`、`NLi`（共 24 个无状态容器）。仅依赖 props、可编译的模板和 scoped WXSS 时使用 `fmp-mode="inline"`。不产生原生组件注册或额外 JS；不能内联的调用会在编译期报错，而不是偷偷引入运行时。
- **原生组件：** 有事件、自有状态、`defineModel` 或 `provide/inject` 时使用 `fmp-mode="native"`。用 `v-model:value` 等命名模型；组件本身不引入 Vue 渲染器。声明为 Boolean 的小程序组件属性（如 `disabled`）可使用简写。
- **WXSS：** 不写 `*` 选择器；使用类定位直接子项。包内字体和背景图应通过相对 `url()` 引用，编译器会内联成 data URI；超过 64 KiB 会告警。WXML 图片及 WXS 模块继续复制到产物。避免在多个页面重复内联大资源。
- **WXML / WXS：** 不在 WXML 插值中生成 `&quot;` 或反斜杠转义，不依赖 WXS 字符串中的反斜杠转义。让编译器处理含引号或实体的静态值；不要手写不受支持的表达式或 `for…in`。
- **Relations：** 组和项优先走最近祖先。调用方提供的 slot 内容可链接；中间组件**自身模板**中的项不能通过 slot 祖先获得关系，缺失的注入会降级。注入绑定（含 ref 默认值）只读；通过提供方函数写回。

## 开发与验收

```sh
pnpm install
pnpm check:generated
pnpm type-check
pnpm lint:check
pnpm check:exports
pnpm test
pnpm build:showcase
```

展示页（`examples/ui-showcase`，共 131 个路由）提供品牌概览卡片、WXS 实时关键字搜索与 8 大分类筛选胶囊、感知页面栈深度的子页统一顶栏（`‹ 返回` / `目录` / 编译模式徽标 / 序号）、代码片段一键复制以及底部 `redirectTo` `上一组件 / 下一组件` 快速切换（避免突破微信 10 层页面栈上限并完整保留首页筛选与滚动位置），所有页面只从公开的 `fuckmp-ui/*` 子路径导入组件。`pnpm build:showcase` 使用游客 AppID 构建 `examples/ui-showcase/dist`。

联调与验收优先使用微信开发者工具 2.x 官方内置 `wechatide` CLI（配合 `wechatide-skill` 与 `miniprogram-dev` 技能），也可通过环境变量注入测试号一键执行端到端回归套件（覆盖 `wcc`/`wcsc` 静态检查、WebView 全量 131 路由与搜索／分类／进退栈交互以及 Skyline + `glass-easel` 引擎验证）：

```sh
FUCKMP_UI_DEVTOOLS_E2E=1 FUCKMP_UI_DEVTOOLS_APPID=<测试号AppID> pnpm test:devtools
```

详细协作与原生边界约定见仓库根目录 [AGENTS.md](../AGENTS.md)。Node 快照和模拟事件不能替代 DevTools 或真机验收。
