# Naive UI 视觉、动效与小程序双引擎适配规范

`fuckmp-ui` 的设计原则是**内部面向微信小程序原生零 VDOM 编译，外部最大程度对齐 [Naive UI](https://www.naiveui.com/en-US) 的视觉质感、过渡动效与 Props 习惯**。组件无需照搬浏览器 DOM 实现逻辑，但用户在切换开关、点击按钮、切换标签页、展开折叠面板、唤起模态框或触发表单校验时，所看到的色彩比例、缓动节奏与 API 命名应与 Naive UI 保持一致，同时在微信 **WebView** 与 **Skyline（`glass-easel`）** 双渲染引擎下稳定达到原生帧率。

## 1. 视觉与动效设计令牌（CSS 变量契约）

所有组件样式均声明 `<style scoped fmp-css-vars="preserve">`，保留运行时 CSS 自定义属性并内置 Naive UI 默认浅色主题回退值。宿主小程序可在 `app.vue` 或页面容器中按需覆盖以下令牌：

| 令牌变量 | 默认值（对齐 Naive UI Light） | 用途 |
| :--- | :--- | :--- |
| `--fmp-ui-bezier` | `cubic-bezier(0.4, 0, 0.2, 1)` | 标准状态切换、位移、尺寸、色彩与旋转缓动曲线 |
| `--fmp-ui-bezier-ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | 模态框、消息胶囊、错误反馈入场减速曲线 |
| `--fmp-ui-bezier-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | 消息胶囊、警告条、卡片退场加速曲线 |
| `--fmp-ui-primary-color` | `#18a058` | 主品牌色与激活边框色 |
| `--fmp-ui-primary-color-pressed` | `#0c7a43` | 主色按压加深态 |
| `--fmp-ui-info-color` | `#2080f0` | 信息态、默认线形进度条主色 |
| `--fmp-ui-success-color` | `#18a058` | 成功态主色 |
| `--fmp-ui-warning-color` | `#f0a020` | 警告态与评分星级默认色 |
| `--fmp-ui-error-color` | `#d03050` | 错误态与徽标默认色 |
| `--fmp-ui-text-color` | `rgb(51, 54, 57)` | 一级正文文本色 |
| `--fmp-ui-muted-color` | `rgb(118, 124, 130)` | 次级说明与辅助图标色 |
| `--fmp-ui-placeholder-color` | `rgb(194, 194, 194)` | 输入框/选择器占位符与禁用图标色 |
| `--fmp-ui-border-color` | `rgb(224, 224, 230)` | 控件默认 `1px` 描边色 |
| `--fmp-ui-divider-color` | `rgb(239, 239, 245)` | 卡片、折叠面板、列表分割线颜色 |
| `--fmp-ui-rail-color` | `rgb(219, 219, 223)` | 开关与进度条未激活轨道背景色 |
| `--fmp-ui-tab-color` | `rgb(247, 247, 250)` | `NTabs` 分段器（`segment`）与卡片页签底色 |
| `--fmp-ui-focus-shadow` | `0 0 0 2px rgba(24, 160, 88, 0.2)` | 输入框与选择器聚焦态单层外发光环 |
| `--fmp-ui-radius` | `3px` | 默认控件圆角（中号控件标准高度 `34px`，正文字号 `14px`） |

## 2. 小程序原生动效架构（零伪 `<Transition>` 方案）

`fuckmp` 编译器明确不伪造浏览器 `<Transition>` 运行时（避免在微信小程序中因 `wx:if` 与 `wx.nextTick` 同帧合并导致入场/退场过渡丢失，同时节省不必要的跨线程 `setData`）。`fuckmp-ui` 针对不同交互形态采用以下 6 类原生动效机制：

| 动效类别 | 代表组件 | 原生双引擎实现方式 | 跨线程 `setData` 开销 |
| :--- | :--- | :--- | :--- |
| 视图线程按压与波纹光晕 | `NButton`、`NTag`、`NListItem`、`NActionSheet` | 微信原生 `hover-class` 触发背景色过渡与 `NButton` `.fmp-ui-button__wave` 扩散淡出 `@keyframes` | **0 次**（纯视图线程响应） |
| 常驻指示节点缩放淡入 | `NCheckbox`、`NRadio`、`NBadge` | 勾号、半选横杠、单选圆点与徽标节点保持挂载，通过 `transform: scale(...)` + `opacity` 在 `.2s` 内平滑切换，彻底消除 `v-if` 闪切 | 仅业务值变更 1 次 |
| 橡皮筋按压与滑块位移 | `NSwitch` | 轨道 `background-color` + 滑块 `left` / `width` `.3s` 过渡；`rubberBand` 开启时按压触控自动拉宽滑块形成弹性反馈 | 触控态轻量布尔切换 |
| `useTemplateRef` 实测几何过渡 | `NTabs`、`NCollapseItem`、`NCollapseTransition` | 编译为 `createSelectorQuery().in(this)`：`NTabs` 实测激活标签 `left`/`width` 驱动底部蓝绿指示条或 `segment` 白色胶囊滑块平移；`NCollapseItem` 实测正文高度驱动 `max-height` + `opacity` 展开收起 | 切换后单次异步测量合并 |
| 原生容器弹层与入场关键帧 | `NModal`、`NDialog`、`NDrawer`、`NSelect`、`NCascader`、`NTreeSelect`、`NColorPicker`、`NDatePicker`、`NTimePicker` | 统一采用微信原生 `<page-container :duration="240">` 接管遮罩淡入、底部/侧边滑入与物理返回手势；`NModal` 中心弹窗叠加 `fadeInScaleUp`（`scale(0.92) -> 1`） | 受控 `show` 切换 1 次 |
| 两阶段退场动画状态机 | `NMessage`、`NDialog`、`NNotification`、`NPopover`、`NTooltip`、`NPopconfirm`、`NPopselect`、`NDropdown`、`NAlert`、`NCard` | 关闭或自动超时时先切入 `closing = true` 播放 `180ms` 退场 `@keyframes`（上滑或缩放淡出），动画结束后再将 `wx:if` 卸载并由单调序号防竞态 | 打开 1 次 + 退场收敛 1 次 |

此外，连续反馈与表单微交互同样对齐 Naive UI：

- **`NProgress`**：填充条 `width .3s` 平滑推进；开启 `processing` 时叠加纯白色渐变流光扫光 `@keyframes fmp-ui-progress-sweep`；支持 `indicatorPlacement="inside" | "outside"`。
- **`NRate`**：支持 `allowHalf` 左右半星触控区，点击星级触发双相位缩放回弹 `@keyframes` 与颜色过渡。
- **`NInputOtp`、`NQrCode`、`NMarquee` 与 `NLoadingBar`**：`NInputOtp` 采用单隐藏 `<input>` 叠加光标闪烁与字符弹入 `@keyframes`（彻底消除多输入框焦点切换导致的软键盘反复弹跳）；`NQrCode` 纯 TS 生成游程合并 SVG Data URI 单 `<image>`（零 `<canvas>` 层级穿透）；`NMarquee` 双轨无缝位移循环；`NLoadingBar` 顶部细进度条支持 `useLoadingBar()` 推进与淡出收敛。
- **表单输入与选择器**（`NInput`、`NInputNumber`、`NSelect`、`NCascader`、`NDatePicker`、`NTimePicker`）：聚焦或弹层展开时呈现 `1px` 主色边框与单层 `2px` 半透明外发光环；选择器右侧箭头随弹层开合做 `180deg` 平滑旋转；`NFormItem` 错误反馈文案带 `fadeDown` 入场动画。

## 3. WebView + Skyline（`glass-easel`）双引擎 WXSS 安全红线

Skyline 渲染引擎采用独立的高性能 C++ 样式与布局管线，不支持部分浏览器隐式回退行为。编写或扩展 `fuckmp-ui` 组件样式时必须遵守以下规则：

1. **禁止使用 `currentColor`**：Skyline 中 `border-color: currentColor` 会回退为纯黑（`#000`）。例如 `NButton` 加载环统一通过显式 CSS 变量 `--fmp-ui-btn-spinner-color` 注入与文字一致的颜色。
2. **禁止 `border-radius: 50%` 搭配非均匀 `border-color`**：例如 `border-right-color: transparent` 在 Skyline 下会导致圆角失效退化为方形线框。所有旋转加载环（`NButton`、`NSwitch`、`NSpin`、`NModal`、`NMessage`）均须采用**双半圆 `overflow: hidden` 裁剪均匀四边色圆环**方案。
3. **禁止依赖 CSS Grid 做折叠动画**：Skyline 不支持 `grid-template-rows: 0fr -> 1fr` 过渡；折叠展开统一使用 `useTemplateRef` `.query().boundingClientRect()` 实测高度配合 `max-height` + `opacity` 过渡。
4. **禁止逗号分隔的多层 `box-shadow`**：Skyline 仅稳定支持单层 `box-shadow`，聚焦光晕统一写为单层 `0 0 0 2px rgba(...)`。
5. **禁止简写 `inset: 0` 与 `pointer-events`**：定位铺满统一显式书写 `top: 0; right: 0; bottom: 0; left: 0;`；不书写 `pointer-events`（避免触发 WXSS 编译期净化告警，事件透传通过节点层级或条件绑定控制）。
6. **`@keyframes` 填充模式规范**：Skyline 不支持 `animation-fill-mode: none | backwards`，组件入场/退场关键帧统一显式使用 `both` 或 `forwards`（且避免在冷启动页面根节点上依赖 `from { opacity: 0 }` 阻塞后台首帧）。
7. **渐变裁切与长页输入滚动容器**：Skyline 不支持 `-webkit-background-clip: text`（`NGradientText` 自动检测 `renderer === 'skyline'` 安全降级为显式主色）；Skyline 页面默认无纵向滚动容器，含原生 `<input>` 的超一屏页面（如展示首页）应包裹 `<scroll-view scroll-y type="list" style="height: 100vh;">` 以保证双引擎滚动与焦点定位一致。

## 4. 对外 Props 命名对齐与 Web 专属属性边界

- **高频可移植能力尽量对齐**：凡是在小程序端具备明确语义的 Naive UI 高频属性、插槽与命名双向绑定均保持同名同习惯，例如：
  - `NButton`：`type`、`size`、`secondary`、`quaternary`、`strong`、`ghost`、`dashed`、`text`、`bordered`、`round`、`circle`、`color`、`textColor`、`iconPlacement`、`block`、`loading`、`disabled`、`#icon`。
  - `NSwitch`：`v-model:value`、`checkedValue`、`uncheckedValue`、`rubberBand`、`round`、`size`、`loading`、`disabled`、`#checked`、`#unchecked`、`#icon`。
  - `NTabs`：`v-model:value`、`type`（`'line' | 'bar' | 'card' | 'segment'`）、`size`、`justifyContent`、`animated`、`options`（含单页签 `disabled`）。
  - `NCollapse` / `NCollapseItem`：`v-model:expanded-names`、`accordion`、`bordered`、`arrowPlacement`（`'left' | 'right'`）、`#header`、`#header-extra`。
  - `NModal`：`v-model:show`、`preset`（`'dialog' | 'card'`）、`type`（状态图标）、`bordered`、`loading`、`positiveText`、`negativeText`、`maskClosable`、`closable`。
- **Web DOM 专属能力明确豁免并逐项文档化**：凡依赖浏览器真实 DOM 树、键盘焦点环或运行时 VNode 渲染函数的属性（如 `to` / `teleport`、`trap-focus`、`auto-focus`、`close-on-esc`、`tag`、`attr-type`、`render-*`、JS 对象形式的 `theme` / `themeOverrides`），均不引入伪兼容空壳，而是在各组件 `src/<name>/README.md` 的「小程序适配与未支持 Web 属性」章节中如实列出并提供小程序原生替代做法。
