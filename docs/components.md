# FuckMP UI 组件总览与 API 速查索引

`fuckmp-ui` 当前提供 **129 个**面向原生微信小程序（WebView + Skyline `glass-easel` 双引擎）的 Vue 3 `<script setup lang="ts">` 组件（含 **24 个** `fmp-mode="inline"` 编译期零实例内联布局/排版容器）以及 **5 个**编译期静态展开的命令式组合式函数：`useMessage()`、`useDialog()`、`useNotification()`、`useLoadingBar()`、`useModal()`，实现上游 Naive UI（`v2.45.3`）全部可移植组件目录 **100% 覆盖**（`92 / 100` 个 `src/components.ts` 目录）。

- **按需导入组件**：`import NButton from 'fuckmp-ui/button'`
- **按需导入公开类型**：`import type { ButtonProps } from 'fuckmp-ui/button/types'`
- **导入静态 Composable**：`import { useMessage } from 'fuckmp-ui/message/composable'`、`useDialog`（`fuckmp-ui/dialog/composable`）、`useNotification`（`fuckmp-ui/notification/composable`）、`useLoadingBar`（`fuckmp-ui/loading-bar/composable`）、`useModal`（`fuckmp-ui/modal/composable`）
- **大模型文档索引**：[`llms.txt`](../llms.txt) · [`llms-full.txt`](../llms-full.txt)
- **AI 编码技能（Agent Skills）**：详见 `skills/fuckmp-ui/SKILL.md`
- **视觉与动效规范**：详见 [Naive UI 视觉、动效与小程序双引擎适配规范](./naive-ui-parity-and-motion.md)
- **组件开发与构建约定**：详见 [UI 组件开发指南](./authoring.md) 与 [协同演进路线图](./roadmap.md)

## 1. 基础、排版与布局（33）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NA` | `fuckmp-ui/a` | `inline` | `href`、`openType`、`underline` | 编译期零实例展开为原生 `<navigator>` 主色路由链接 | [README](../src/a/README.md) · [最小用法](../src/a/demo.md) |
| `NBlockquote` | `fuckmp-ui/blockquote` | `inline` | `alignText` | 编译期零实例内联展开，还原 Naive UI `4px` 左侧强调竖线引用排版 | [README](../src/blockquote/README.md) · [最小用法](../src/blockquote/demo.md) |
| `NButton` | `fuckmp-ui/button` | `native` | `type`、`size`、`secondary`、`quaternary`、`strong`、`ghost`、`dashed`、`text`、`bordered`、`round`、`circle`、`color`、`textColor`、`iconPlacement`、`block`、`loading`、`disabled` | 视图线程零 `setData` 波纹光晕扩散、`.25s` 色彩过渡、Skyline 安全双圆裁剪旋转环 | [README](../src/button/README.md) · [最小用法](../src/button/demo.md) |
| `NButtonGroup` | `fuckmp-ui/button-group` | `inline` | `vertical`、`size` | 编译期零实例紧凑按钮组合布局容器 | [README](../src/button-group/README.md) · [最小用法](../src/button-group/demo.md) |
| `NConfigProvider` | `fuckmp-ui/config-provider` | `native` | `theme`、`themeOverrides`（`common.*`）、`size`、`disabled`、`primaryColor`..`borderRadius` | 作用域 `--fmp-ui-*` CSS 变量与原生 `relations` 级联同步，亮暗主题 `.25s` 平滑切换 | [README](../src/config-provider/README.md) · [最小用法](../src/config-provider/demo.md) |
| `NDivider` | `fuckmp-ui/divider` | `native` | `dashed`、`vertical`、`titlePlacement`（`'left' \| 'center' \| 'right'`） | 对齐 Naive UI `rgb(239, 239, 245)` 分割线色与文字嵌线排版 | [README](../src/divider/README.md) · [最小用法](../src/divider/demo.md) |
| `NFlex` | `fuckmp-ui/flex` | `inline` | `vertical`、`justify`、`align`、`wrap`、`inline`、`size` | 编译期零组件实例弹性盒子展开，无多余宿主层级 | [README](../src/flex/README.md) · [最小用法](../src/flex/demo.md) |
| `NFloatButton` | `fuckmp-ui/float-button` | `native` | `shape`、`type`、`width`、`height`、`right`、`bottom`、`position`、`icon`、`description` | 右下悬浮快捷球，`hover-class` `scale(0.93)` 按压回弹反馈 | [README](../src/float-button/README.md) · [最小用法](../src/float-button/demo.md) |
| `NFloatButtonGroup` | `fuckmp-ui/float-button-group` | `native` | `shape`、`position`、`right`、`bottom`、`gap` | 多悬浮球纵列或胶囊堆叠组 | [README](../src/float-button-group/README.md) · [最小用法](../src/float-button-group/demo.md) |
| `NGi` | `fuckmp-ui/gi` | `inline` | `span`、`cols`、`offset`、`xGap`、`suffix` | 编译期静态百分比算术折叠（零 WXS 开销），支持偏移列与 `suffix` 吸附 | [README](../src/gi/README.md) · [最小用法](../src/gi/demo.md) |
| `NGradientText` | `fuckmp-ui/gradient-text` | `native` | `text`、`type`、`size`、`deg`、`from`、`to` | WebView 线性渐变文字裁剪，Skyline 自动检测优雅回退语义主色（防透明隐形） | [README](../src/gradient-text/README.md) · [最小用法](../src/gradient-text/demo.md) |
| `NGrid` | `fuckmp-ui/grid` | `inline` | `cols`、`xGap`、`yGap`、`collapsed` | 编译期零实例双引擎 Flex 折行栅格，规避 Skyline 无 CSS Grid 限制 | [README](../src/grid/README.md) · [最小用法](../src/grid/demo.md) |
| `NH1` | `fuckmp-ui/h1` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` | 编译期零实例 `28px` 标题排版与语义竖条（零 `em` 单位） | [README](../src/h1/README.md) · [最小用法](../src/h1/demo.md) |
| `NH2` | `fuckmp-ui/h2` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` | 编译期零实例 `22px` 标题排版与语义竖条（零 `em` 单位） | [README](../src/h2/README.md) · [最小用法](../src/h2/demo.md) |
| `NH3` | `fuckmp-ui/h3` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` | 编译期零实例 `18px` 标题排版与语义竖条（零 `em` 单位） | [README](../src/h3/README.md) · [最小用法](../src/h3/demo.md) |
| `NH4` | `fuckmp-ui/h4` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` | 编译期零实例 `16px` 标题排版与语义竖条（零 `em` 单位） | [README](../src/h4/README.md) · [最小用法](../src/h4/demo.md) |
| `NH5` | `fuckmp-ui/h5` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` | 编译期零实例 `15px` 标题排版与语义竖条（零 `em` 单位） | [README](../src/h5/README.md) · [最小用法](../src/h5/demo.md) |
| `NH6` | `fuckmp-ui/h6` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` | 编译期零实例 `14px` 标题排版与语义竖条（零 `em` 单位） | [README](../src/h6/README.md) · [最小用法](../src/h6/demo.md) |
| `NHr` | `fuckmp-ui/hr` | `inline` | `dashed` | 编译期零实例 `1px` 实/虚水平分隔线 | [README](../src/hr/README.md) · [最小用法](../src/hr/demo.md) |
| `NIcon` | `fuckmp-ui/icon` | `native` | `name`、`src`、`size`、`color`、`depth` | 内置 20+ 常用符号映射与 SVG/PNG 图标图片统一尺寸着色容器 | [README](../src/icon/README.md) · [最小用法](../src/icon/demo.md) |
| `NIconWrapper` | `fuckmp-ui/icon-wrapper` | `native` | `size`、`borderRadius`、`color`、`iconColor` | 圆角色块图标底托容器 | [README](../src/icon-wrapper/README.md) · [最小用法](../src/icon-wrapper/demo.md) |
| `NLayout` | `fuckmp-ui/layout` | `inline` | `hasSider`、`embedded` | 编译期零实例页面与侧边栏双轴弹性骨架容器 | [README](../src/layout/README.md) · [最小用法](../src/layout/demo.md) |
| `NLayoutContent` | `fuckmp-ui/layout-content` | `inline` | `embedded` | 编译期零实例自适应主内容区容器 | [README](../src/layout-content/README.md) · [最小用法](../src/layout-content/demo.md) |
| `NLayoutFooter` | `fuckmp-ui/layout-footer` | `inline` | `bordered`、`inverted` | 编译期零实例页脚容器 | [README](../src/layout-footer/README.md) · [最小用法](../src/layout-footer/demo.md) |
| `NLayoutHeader` | `fuckmp-ui/layout-header` | `inline` | `bordered`、`inverted` | 编译期零实例页头栏容器 | [README](../src/layout-header/README.md) · [最小用法](../src/layout-header/demo.md) |
| `NLayoutSider` | `fuckmp-ui/layout-sider` | `native` | `v-model:collapsed`、`width`、`collapsedWidth`、`bordered`、`showTrigger` | `.24s` 侧栏宽度平滑收拢动画与折叠圆钮箭头翻转 | [README](../src/layout-sider/README.md) · [最小用法](../src/layout-sider/demo.md) |
| `NLi` | `fuckmp-ui/li` | `inline` | `marker` | 编译期零实例双列悬挂缩进列表项 | [README](../src/li/README.md) · [最小用法](../src/li/demo.md) |
| `NOl` | `fuckmp-ui/ol` | `inline` | `alignText` | 编译期零实例有序列表容器 | [README](../src/ol/README.md) · [最小用法](../src/ol/demo.md) |
| `NP` | `fuckmp-ui/p` | `inline` | `depth`（`1 \| 2 \| 3`） | 编译期零实例三档灰度正文段落 | [README](../src/p/README.md) · [最小用法](../src/p/demo.md) |
| `NScrollbar` | `fuckmp-ui/scrollbar` | `native` | `xScrollable`、`maxHeight`、`height`、`showScrollbar` | 封装微信原生增强 `<scroll-view enhanced>` 双轴顺滑滚动容器 | [README](../src/scrollbar/README.md) · [最小用法](../src/scrollbar/demo.md) |
| `NSpace` | `fuckmp-ui/space` | `inline` | `size`、`vertical`、`justify`、`align`、`wrap`、`reverse` | 编译期零自定义组件实例内联展开为原生 Flex `<view>` | [README](../src/space/README.md) · [最小用法](../src/space/demo.md) |
| `NText` | `fuckmp-ui/text` | `native` | `type`、`depth`、`strong`、`italic`、`underline`、`delete`、`code`、`selectable` | Naive UI 五种语义色、三级字色深度与行内代码/删除线排版 | [README](../src/text/README.md) · [最小用法](../src/text/demo.md) |
| `NUl` | `fuckmp-ui/ul` | `inline` | `alignText` | 编译期零实例无序列表容器 | [README](../src/ul/README.md) · [最小用法](../src/ul/demo.md) |

## 2. 导航（15）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NAffix` | `fuckmp-ui/affix` | `native` | `top`、`bottom`、`position`、`fixed`、`zIndex`、`background`、`bordered` | 渲染线程 `position: sticky` 零 `setData` 吸顶与受控 `fixed` 切换 | [README](../src/affix/README.md) · [最小用法](../src/affix/demo.md) |
| `NAnchor` | `fuckmp-ui/anchor` | `native` | `v-model:value`、`items`、`type`、`showRail`、`showBackground`、`affix`、`top` | 原生 `relations` 联动章节目录导轨与翠绿激活竖条过渡 | [README](../src/anchor/README.md) · [最小用法](../src/anchor/demo.md) |
| `NAnchorLink` | `fuckmp-ui/anchor-link` | `native` | `title`、`href`、`indent`、`active`、`disabled` | 自动注入 `fmp-ui-anchor` 父级上下文，平铺多级 `indent` 零递归 | [README](../src/anchor-link/README.md) · [最小用法](../src/anchor-link/demo.md) |
| `NBackTop` | `fuckmp-ui/back-top` | `native` | `v-model:show`、`scrollTop`、`visibilityHeight`、`right`、`bottom`、`duration` | 常驻节点 `scale + opacity` `.24s` 浮现，兼容页面与 Skyline `<scroll-view>` | [README](../src/back-top/README.md) · [最小用法](../src/back-top/demo.md) |
| `NBreadcrumb` | `fuckmp-ui/breadcrumb` | `native` | `separator` | 原生 `relations` 向子级统一下发分隔符，窄屏自然折行 | [README](../src/breadcrumb/README.md) · [最小用法](../src/breadcrumb/demo.md) |
| `NBreadcrumbItem` | `fuckmp-ui/breadcrumb-item` | `native` | `label`、`separator`、`href`、`clickable`、`disabled`、`last` | 零 `setData` `hover-class` 按压高亮，支持路由跳转 | [README](../src/breadcrumb-item/README.md) · [最小用法](../src/breadcrumb-item/demo.md) |
| `NDropdown` | `fuckmp-ui/dropdown` | `native` | `v-model:show`、`options`、`placement`、`trigger`、`showArrow`、`disabled`、`width` | 就近弹出分组/分割线/危险项菜单，双阶段渐隐退场 + 透明遮罩 | [README](../src/dropdown/README.md) · [最小用法](../src/dropdown/demo.md) |
| `NMenu` | `fuckmp-ui/menu` | `native` | `v-model:value`、`v-model:expanded-keys`、`options`、`mode`、`accordion`、`collapsed`、`indent`、`inverted` | 单层扁平化零递归垂直/水平导航菜单，支持手风琴与深色反转侧栏 | [README](../src/menu/README.md) · [最小用法](../src/menu/demo.md) |
| `NNavBar` | `fuckmp-ui/nav-bar` | `native` | `title`、`backText`、`showBack`、`bordered`、`safeAreaInsetTop`、`capsulePadding`、`autoNavigateBack`、`height` | 自动读取状态栏安全区与右上角胶囊尺寸，原生适配 Skyline 自定义顶栏 | [README](../src/nav-bar/README.md) · [最小用法](../src/nav-bar/demo.md) |
| `NPageHeader` | `fuckmp-ui/page-header` | `native` | `title`、`subtitle`、`backText`、`showBack`、`extra`、`bordered` | 详情页返回箭头、竖线分隔、主副标题与 `#extra` 聚合页头 | [README](../src/page-header/README.md) · [最小用法](../src/page-header/demo.md) |
| `NPagination` | `fuckmp-ui/pagination` | `native` | `v-model:page`、`pageCount`、`itemCount`、`pageSize`、`pageSlot`、`simple`、`size`、`disabled` | 页码激活态 `.2s` 过渡与省略号窗口自动折叠 | [README](../src/pagination/README.md) · [最小用法](../src/pagination/demo.md) |
| `NStep` | `fuckmp-ui/step` | `native` | `index`、`title`、`description`、`status`、`clickable`、`disabled`、`last` | 圆章指示器与连接线 `.25s` 变色流转，`last` 末项弹性收尾 | [README](../src/step/README.md) · [最小用法](../src/step/demo.md) |
| `NSteps` | `fuckmp-ui/steps` | `native` | `v-model:current`、`status`、`vertical`、`size` | 原生 `relations` 驱动子步骤状态同步 | [README](../src/steps/README.md) · [最小用法](../src/steps/demo.md) |
| `NTabPane` | `fuckmp-ui/tab-pane` | `native` | `name`、`tab`、`disabled`、`closable`、`displayDirective`（`'if' \| 'show' \| 'show:lazy'`） | 声明式注册至父级 `NTabs`，支持懒挂载状态保活 | [README](../src/tab-pane/README.md) · [最小用法](../src/tab-pane/demo.md) |
| `NTabs` | `fuckmp-ui/tabs` | `native` | `v-model:value`、`defaultValue`、`options`、`type`、`size`、`closable`、`addable`、`animated` | 兼容声明式 `NTabPane` 与 `:options`，实测滑动指示条 | [README](../src/tabs/README.md) · [最小用法](../src/tabs/demo.md) |

## 3. 表单与数据录入（28）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NAutoComplete` | `fuckmp-ui/auto-complete` | `native` | `v-model:value`、`options`、`placeholder`、`clearable`、`disabled`、`size`、`status`、`emptyText`、`showEmpty` | 实时输入建议浮层，`.18s` 缩放淡入与双阶段渐隐退场 | [README](../src/auto-complete/README.md) · [最小用法](../src/auto-complete/demo.md) |
| `NCascader` | `fuckmp-ui/cascader` | `native` | `v-model:value`、`v-model:show`、`options`、`checkStrategy`、`separator`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | 面包屑多级 `<page-container>` 选择器与 WXS `join` 路径拼接 | [README](../src/cascader/README.md) · [最小用法](../src/cascader/demo.md) |
| `NCheckbox` | `fuckmp-ui/checkbox` | `native` | `v-model:checked`、`value`、`label`、`indeterminate`、`checkedValue`、`uncheckedValue`、`size`、`disabled` | 常驻勾号/半选横杠 `scale(0.45) -> 1` `.2s` 缩放过渡 | [README](../src/checkbox/README.md) · [最小用法](../src/checkbox/demo.md) |
| `NCheckboxGroup` | `fuckmp-ui/checkbox-group` | `native` | `v-model:value`、`min`、`max`、`disabled` | 原生 `relations` 组状态同步与上下界自动禁用联动 | [README](../src/checkbox-group/README.md) · [最小用法](../src/checkbox-group/demo.md) |
| `NColorPicker` | `fuckmp-ui/color-picker` | `native` | `v-model:value`、`v-model:show`、`swatches`、`showAlpha`、`size`、`disabled`、`title` | 色样触发栏 + `<page-container>` 色卡快选与 R/G/B/Alpha 原生滑杆调色 | [README](../src/color-picker/README.md) · [最小用法](../src/color-picker/demo.md) |
| `NDatePicker` | `fuckmp-ui/date-picker` | `native` | `v-model:value`、`v-model:show`、`type`、`minYear`、`maxYear`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | 原生 `<picker-view v-model>` 多列滚轮与闰年天数联动 | [README](../src/date-picker/README.md) · [最小用法](../src/date-picker/demo.md) |
| `NDynamicInput` | `fuckmp-ui/dynamic-input` | `native` | `v-model:value`、`preset`（`'input' \| 'pair'`）、`min`、`max`、`placeholder`、`keyPlaceholder`、`valuePlaceholder`、`showSortButton`、`disabled`、`createButtonText` | 单列或键值对动态增删与上下移动排序，行滑入 `.18s` 动画 | [README](../src/dynamic-input/README.md) · [最小用法](../src/dynamic-input/demo.md) |
| `NDynamicTags` | `fuckmp-ui/dynamic-tags` | `native` | `v-model:value`、`max`、`size`、`type`、`closable`、`disabled`、`round`、`addText`、`inputPlaceholder` | 原地展开内联输入框新增标签胶囊与 `.18s` 缩放进入动画 | [README](../src/dynamic-tags/README.md) · [最小用法](../src/dynamic-tags/demo.md) |
| `NForm` | `fuckmp-ui/form` | `native` | `model`、`rules`、`disabled`、`size`、`labelPlacement`、`labelWidth`、`labelAlign`、`showRequireMark`；暴露 `validate()` / `restoreValidation()` | 三层原生 `relations` 下发状态与强类型异步表单校验 | [README](../src/form/README.md) · [最小用法](../src/form/demo.md) |
| `NFormItem` | `fuckmp-ui/form-item` | `native` | `label`、`path`、`rule`（支持 `validator` / `email` / `url` / `warning`）、`required`、`feedback`；暴露 `validate()` | 校验错误/警告文案 `fadeDown` 入场并联动子控件边框 | [README](../src/form-item/README.md) · [最小用法](../src/form-item/demo.md) |
| `NFormItemGi` | `fuckmp-ui/form-item-gi` | `native` | `span`、`cols`、`offset`、`xGap`、`suffix` + 全部 `NFormItem` 属性 | `fmp-host-style-expr` 24 列百分比栅格占宽 + 单实例表单项校验 | [README](../src/form-item-gi/README.md) · [最小用法](../src/form-item-gi/demo.md) |
| `NInput` | `fuckmp-ui/input` | `native` | `v-model:value`、`type`、`size`、`status`、`placeholder`、`clearable`、`round`、`maxlength`、`showCount`、`disabled`、`readonly` | 聚焦主色描边与单层外发光环 `.25s` 过渡 | [README](../src/input/README.md) · [最小用法](../src/input/demo.md) |
| `NInputGroup` | `fuckmp-ui/input-group` | `inline` | `compact` | 编译期零实例紧凑横向输入前缀/后缀组合容器 | [README](../src/input-group/README.md) · [最小用法](../src/input-group/demo.md) |
| `NInputGroupLabel` | `fuckmp-ui/input-group-label` | `inline` | `size`、`bordered` | 编译期零实例输入组静态前后缀标签块 | [README](../src/input-group-label/README.md) · [最小用法](../src/input-group-label/demo.md) |
| `NInputNumber` | `fuckmp-ui/input-number` | `native` | `v-model:value`、`min`、`max`、`step`、`precision`、`size`、`status`、`showButton`、`buttonPlacement`、`disabled`、`readonly` | 步进按钮按压过渡与小数浮点误差自动消除 | [README](../src/input-number/README.md) · [最小用法](../src/input-number/demo.md) |
| `NInputOtp` | `fuckmp-ui/input-otp` | `native` | `v-model:value`、`length`、`mask`、`type`、`size`、`status`、`disabled`、`block`、`gap`、`placeholder` | 单隐藏 `<input>` 驱动多格视觉单元（真机零键盘弹跳）+ 光标闪烁 + `@finish` | [README](../src/input-otp/README.md) · [最小用法](../src/input-otp/demo.md) |
| `NMention` | `fuckmp-ui/mention` | `native` | `v-model:value`、`options`、`prefix`、`separator`、`type`、`placeholder`、`disabled`、`clearable` | `detail.cursor` 光标 `@` 词元识别、建议浮层与自动回填 | [README](../src/mention/README.md) · [最小用法](../src/mention/demo.md) |
| `NRadio` | `fuckmp-ui/radio` | `native` | `v-model:checked`、`value`、`label`、`size`、`disabled` | 常驻圆点 `scale(0.35) -> 1` `.2s` 缩放过渡 | [README](../src/radio/README.md) · [最小用法](../src/radio/demo.md) |
| `NRadioButton` | `fuckmp-ui/radio-button` | `native` | `v-model:checked`、`value`、`label`、`size`、`disabled` | 自动注入 `fmp-ui-radio-group` 实现分段按钮式单选高亮切换 | [README](../src/radio-button/README.md) · [最小用法](../src/radio-button/demo.md) |
| `NRadioGroup` | `fuckmp-ui/radio-group` | `native` | `v-model:value`、`disabled` | 原生 `relations` 单选互斥同步（同时兼容 `NRadio` 与 `NRadioButton`） | [README](../src/radio-group/README.md) · [最小用法](../src/radio-group/demo.md) |
| `NRate` | `fuckmp-ui/rate` | `native` | `v-model:value`、`count`、`allowHalf`、`clearable`、`size`、`color`、`readonly`、`disabled` | 左右半星触控评分与点选双相位弹跳 `@keyframes` | [README](../src/rate/README.md) · [最小用法](../src/rate/demo.md) |
| `NSelect` | `fuckmp-ui/select` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | `<page-container>` 底部圆角弹层单选/多选 | [README](../src/select/README.md) · [最小用法](../src/select/demo.md) |
| `NSlider` | `fuckmp-ui/slider` | `native` | `v-model:value`、`min`、`max`、`step`、`showTooltip`、`activeColor`、`backgroundColor`、`blockSize`、`disabled` | 原生 `<slider>` 跟手拖动与实时数值徽标 | [README](../src/slider/README.md) · [最小用法](../src/slider/demo.md) |
| `NSwitch` | `fuckmp-ui/switch` | `native` | `v-model:value`、`checkedValue`、`uncheckedValue`、`rubberBand`、`round`、`size`、`loading`、`disabled` | `.3s` 轨道滑块过渡、按压橡皮筋拉宽与双圆加载环 | [README](../src/switch/README.md) · [最小用法](../src/switch/demo.md) |
| `NTimePicker` | `fuckmp-ui/time-picker` | `native` | `v-model:value`、`v-model:show`、`showSeconds`、`hourStep`、`minuteStep`、`secondStep`、`clearable`、`disabled` | 原生 `<picker-view v-model>` 时/分/秒步进滚轮 | [README](../src/time-picker/README.md) · [最小用法](../src/time-picker/demo.md) |
| `NTransfer` | `fuckmp-ui/transfer` | `native` | `v-model:value`、`options`、`sourceTitle`、`targetTitle`、`sourceFilterable`、`filterPlaceholder`、`clearable`、`disabled` | 移动端宽幅「待选 ⇄ 已选」分段穿梭面板，支持搜索、全选与清空 | [README](../src/transfer/README.md) · [最小用法](../src/transfer/demo.md) |
| `NTreeSelect` | `fuckmp-ui/tree-select` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`filterable`、`clearable`、`defaultExpandAll`、`placeholder`、`title`、`disabled` | `<page-container>` 底部抽屉 + 零递归扁平树检索选择（深度与环防护） | [README](../src/tree-select/README.md) · [最小用法](../src/tree-select/demo.md) |
| `NUpload` | `fuckmp-ui/upload` | `native` | `v-model:file-list`、`max`、`multiple`、`accept`、`showRemoveButton`、`triggerText`、`disabled` | 封装 `wx.chooseMedia`、上传状态与大图预览 | [README](../src/upload/README.md) · [最小用法](../src/upload/demo.md) |

## 4. 数据展示（35）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NAvatar` | `fuckmp-ui/avatar` | `native` | `src`、`size`、`round`、`color` | 图片裁剪与文字占位回退 | [README](../src/avatar/README.md) · [最小用法](../src/avatar/demo.md) |
| `NAvatarGroup` | `fuckmp-ui/avatar-group` | `native` | `options`、`max`、`size`、`round`、`expandOnTap` | 白边圆形叠层、超出 `+N` 聚合与点击 `-10px -> +4px` 平滑展开过渡 | [README](../src/avatar-group/README.md) · [最小用法](../src/avatar-group/demo.md) |
| `NBadge` | `fuckmp-ui/badge` | `native` | `value`、`max`、`dot`、`processing`、`show`、`showZero`、`type` | 显隐 `scale + opacity` 过渡与 `processing` 呼吸脉冲环 | [README](../src/badge/README.md) · [最小用法](../src/badge/demo.md) |
| `NCalendar` | `fuckmp-ui/calendar` | `native` | `v-model:value`、`minDate`、`maxDate`、`readonly`、`showTodayButton`、`firstDayOfWeek`、`todayText` | 双引擎 42 格月历面板与纯算术闰年星期推导 | [README](../src/calendar/README.md) · [最小用法](../src/calendar/demo.md) |
| `NCard` | `fuckmp-ui/card` | `native` | `title`、`size`、`bordered`、`embedded`、`segmented`、`hoverable`、`closable` | `useSlots()` 空槽零幽灵留白、分段边线与退场缩放动画 | [README](../src/card/README.md) · [最小用法](../src/card/demo.md) |
| `NCarousel` | `fuckmp-ui/carousel` | `native` | `v-model:current-index`、`slides`、`autoplay`、`interval`、`duration`、`loop`、`direction`、`showDots`、`dotType`、`height` | 原生 `<swiper>` 硬件滑动与胶囊指示条伸缩动画 | [README](../src/carousel/README.md) · [最小用法](../src/carousel/demo.md) |
| `NCode` | `fuckmp-ui/code` | `native` | `code`、`language`、`showLineNumbers`、`wordWrap`、`inline`、`trim` | 零 `highlight.js` 体积内置词法着色、等宽行号与 `user-select` 长按复制 | [README](../src/code/README.md) · [最小用法](../src/code/demo.md) |
| `NCollapse` | `fuckmp-ui/collapse` | `native` | `v-model:expanded-names`、`accordion`、`bordered`、`arrowPlacement`、`disabled` | 原生 `relations` 协调多开或手风琴单开 | [README](../src/collapse/README.md) · [最小用法](../src/collapse/demo.md) |
| `NCollapseItem` | `fuckmp-ui/collapse-item` | `native` | `name`、`title`、`arrowPlacement`、`disabled` | `useTemplateRef` 实测正文高度平滑展开收起 | [README](../src/collapse-item/README.md) · [最小用法](../src/collapse-item/demo.md) |
| `NCollapseTransition` | `fuckmp-ui/collapse-transition` | `native` | `show`、`duration` | 通用高度 + 透明度手风琴折叠包装器（规避 Skyline 无 `0fr -> 1fr`） | [README](../src/collapse-transition/README.md) · [最小用法](../src/collapse-transition/demo.md) |
| `NCountdown` | `fuckmp-ui/countdown` | `native` | `duration`、`active`、`precision`、`showDays`；暴露 `reset()` | 墙钟截止时间戳校准（后台切回零累积漂移）+ `tabular-nums` 等宽数字 | [README](../src/countdown/README.md) · [最小用法](../src/countdown/demo.md) |
| `NDataTable` | `fuckmp-ui/data-table` | `native` | `columns`、`data`、`rowKey`、`bordered`、`striped`、`singleLine`、`size`、`loading`、`emptyText`、`maxHeight` | `<scroll-view scroll-x>` 双引擎横向滚动数据表 | [README](../src/data-table/README.md) · [最小用法](../src/data-table/demo.md) |
| `NDescriptions` | `fuckmp-ui/descriptions` | `native` | `title`、`column`、`bordered`、`labelPlacement`、`labelAlign`、`size`、`separator` | 原生 `relations` 同步子详情单元格 | [README](../src/descriptions/README.md) · [最小用法](../src/descriptions/demo.md) |
| `NDescriptionsItem` | `fuckmp-ui/descriptions-item` | `native` | `label`、`value`、`span`、`cols` | `:fmp-host-style` 编译期静态百分比跨列折叠 | [README](../src/descriptions-item/README.md) · [最小用法](../src/descriptions-item/demo.md) |
| `NEllipsis` | `fuckmp-ui/ellipsis` | `native` | `v-model:expanded`、`text`、`lineClamp`、`expandTrigger` | `<text :max-lines>` 双引擎真省略号与点击展开/收起 | [README](../src/ellipsis/README.md) · [最小用法](../src/ellipsis/demo.md) |
| `NEmpty` | `fuckmp-ui/empty` | `native` | `description`、`showDescription`、`showIcon`、`size` | 轻量空状态占位排版 | [README](../src/empty/README.md) · [最小用法](../src/empty/demo.md) |
| `NHeatmap` | `fuckmp-ui/heatmap` | `native` | `data`、`weeks`、`colors`、`showWeekLabels`、`showColorIndicator`、`lessText`、`moreText`、`unit` | 7 行周矩阵 `<scroll-view scroll-x>` 活跃热力图与单格描边放大回显 | [README](../src/heatmap/README.md) · [最小用法](../src/heatmap/demo.md) |
| `NHighlight` | `fuckmp-ui/highlight` | `native` | `text`、`patterns`、`caseSensitive`、`highlightBackground`、`highlightColor` | 单外层 `<text>` 嵌套高亮 `<text>` 词元，Skyline 跨行折行不断裂 | [README](../src/highlight/README.md) · [最小用法](../src/highlight/demo.md) |
| `NImage` | `fuckmp-ui/image` | `native` | `src`、`fallbackSrc`、`previewSrc`、`previewDisabled`、`objectFit`、`width`、`height`、`round`、`radius`、`lazy`、`alt` | `.28s` 柔和渐显、失败回退与点击预览 | [README](../src/image/README.md) · [最小用法](../src/image/demo.md) |
| `NImageGroup` | `fuckmp-ui/image-group` | `native` | `items`、`urls`、`columns`、`gap`、`height`、`radius`、`mode`、`previewDisabled` | 多列九宫格相册，点击联动 `wx.previewImage` 原生全屏滑屏画廊 | [README](../src/image-group/README.md) · [最小用法](../src/image-group/demo.md) |
| `NInfiniteScroll` | `fuckmp-ui/infinite-scroll` | `native` | `distance`、`height`、`loading`、`finished`、`loadingText`、`finishedText` | 触底增量加载 + `loading \|\| finished` 互斥防重入锁 + 双圆加载环 | [README](../src/infinite-scroll/README.md) · [最小用法](../src/infinite-scroll/demo.md) |
| `NList` | `fuckmp-ui/list` | `native` | `bordered`、`hoverable`、`clickable`、`showDivider` | 原生 `relations` 向子级统一下发列表配置 | [README](../src/list/README.md) · [最小用法](../src/list/demo.md) |
| `NListItem` | `fuckmp-ui/list-item` | `native` | `title`、`description`、`clickable`、`showArrow`、`disabled` | 视图线程 `hover-class` 按压反馈 | [README](../src/list-item/README.md) · [最小用法](../src/list-item/demo.md) |
| `NMarquee` | `fuckmp-ui/marquee` | `native` | `text`、`speed`、`paused`、`pauseOnTap`、`gap` | 首尾双轨道渲染线程 GPU `translate3d(-100%,0,0)` 零 `setData` 无缝滚动 | [README](../src/marquee/README.md) · [最小用法](../src/marquee/demo.md) |
| `NNumberAnimation` | `fuckmp-ui/number-animation` | `native` | `from`、`to`、`duration`、`precision`、`showSeparator`、`active`；暴露 `play()` | 五次缓出曲线数字滚动与千分位格式化 | [README](../src/number-animation/README.md) · [最小用法](../src/number-animation/demo.md) |
| `NQrCode` | `fuckmp-ui/qr-code` | `native` | `value`、`size`、`color`、`backgroundColor`、`padding`、`errorCorrectionLevel`、`iconSrc`、`iconSize`、`iconBackgroundColor`、`iconBorderRadius` | 纯 TS ISO/IEC 18004 `GF(256)` 编码输出单 `<image>` 矢量 SVG（零 Canvas 竞态） | [README](../src/qr-code/README.md) · [最小用法](../src/qr-code/demo.md) |
| `NStatistic` | `fuckmp-ui/statistic` | `native` | `label`、`value`、`prefix`、`suffix`、`tabularNums` | 等宽数字统计指标排版 | [README](../src/statistic/README.md) · [最小用法](../src/statistic/demo.md) |
| `NTable` | `fuckmp-ui/table` | `native` | `headers`、`rows`、`bordered`、`striped`、`singleLine`、`singleColumn`、`size` | 轻量声明式二维静态规格表（斑马纹与行列线控制） | [README](../src/table/README.md) · [最小用法](../src/table/demo.md) |
| `NTag` | `fuckmp-ui/tag` | `native` | `v-model:checked`、`type`、`size`、`round`、`bordered`、`checkable`、`closable`、`disabled` | 可勾选与可关闭标签胶囊 | [README](../src/tag/README.md) · [最小用法](../src/tag/demo.md) |
| `NThing` | `fuckmp-ui/thing` | `native` | `title`、`titleExtra`、`description`、`content`、`footer`、`contentIndented` | 完整对齐 7 个 Naive UI 插槽的左图右文信息流对象 | [README](../src/thing/README.md) · [最小用法](../src/thing/demo.md) |
| `NTime` | `fuckmp-ui/time` | `native` | `time`、`to`、`type`（`'datetime' \| 'date' \| 'relative'`）、`format`、`unix`、`utcOffset` | 零 `date-fns` 纯算术公历与中文相对时间格式化 | [README](../src/time/README.md) · [最小用法](../src/time/demo.md) |
| `NTimeline` | `fuckmp-ui/timeline` | `native` | `horizontal`、`size`、`iconSize` | 原生 `relations` 纵向/横向时间轴 | [README](../src/timeline/README.md) · [最小用法](../src/timeline/demo.md) |
| `NTimelineItem` | `fuckmp-ui/timeline-item` | `native` | `type`、`title`、`content`、`time`、`lineType`、`color`、`last` | 五种语义圆环与实虚连接线 | [README](../src/timeline-item/README.md) · [最小用法](../src/timeline-item/demo.md) |
| `NTree` | `fuckmp-ui/tree` | `native` | `v-model:expanded-keys`、`v-model:selected-keys`、`v-model:checked-keys`、`data`、`selectable`、`multiple`、`checkable`、`accordion`、`pattern`、`indent` | 单层拍平零递归树形控件（防环与 `<= 500` 节点预算守卫） | [README](../src/tree/README.md) · [最小用法](../src/tree/demo.md) |
| `NVirtualList` | `fuckmp-ui/virtual-list` | `native` | `items`、`itemSize`、`height`、`overscan` | 跨行节流视口切片虚拟列表，千行数据恒定仅挂载十余个真实节点 | [README](../src/virtual-list/README.md) · [最小用法](../src/virtual-list/demo.md) |

## 5. 反馈与浮层（18）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NActionSheet` | `fuckmp-ui/action-sheet` | `native` | `v-model:show`、`title`、`description`、`options`、`cancelText`、`showCancel`、`closeOnSelect`、`maskClosable` | `<page-container>` 底部圆角动作面板 | [README](../src/action-sheet/README.md) · [最小用法](../src/action-sheet/demo.md) |
| `NAlert` | `fuckmp-ui/alert` | `native` | `title`、`type`、`closable`、`bordered`、`showIcon` | 关闭两阶段 `180ms` 上移淡出退场 | [README](../src/alert/README.md) · [最小用法](../src/alert/demo.md) |
| `NDialog` + `useDialog` | `fuckmp-ui/dialog` · `fuckmp-ui/dialog/composable` | `native` + 静态 composable | `v-model:show`、`type`、`title`、`content`、`positiveText`、`negativeText`、`iconPlacement`、`loading`、`inline`；`useDialog()` | `<page-container position="center">` `.22s` 缩放确认框 + `inline` 卡片预览 | [README](../src/dialog/README.md) · [最小用法](../src/dialog/demo.md) |
| `NDrawer` | `fuckmp-ui/drawer` | `native` | `v-model:show`、`placement`、`title`、`width`、`defaultWidth`、`height`、`defaultHeight`、`showMask`、`round` | `<page-container>` 四向滑入抽屉与 `NDrawerContent` 上下文联动 | [README](../src/drawer/README.md) · [最小用法](../src/drawer/demo.md) |
| `NDrawerContent` | `fuckmp-ui/drawer-content` | `native` | `title`、`closable`、`bordered`、`nativeScrollbar` | 标准三段式抽屉头/滚动体/底栏容器，`useSlots()` 空槽抑制 | [README](../src/drawer-content/README.md) · [最小用法](../src/drawer-content/demo.md) |
| `NLoadingBar` + `useLoadingBar` | `fuckmp-ui/loading-bar` · `fuckmp-ui/loading-bar/composable` | `native` + 静态 composable | `active`、`status`、`progress`、`height`、`safeAreaInsetTop`、`inline`；`useLoadingBar()` | 视口顶部 `.26s` 非阻塞进度条推进与冲顶渐隐卸载 | [README](../src/loading-bar/README.md) · [最小用法](../src/loading-bar/demo.md) |
| `NMessage` + `useMessage` | `fuckmp-ui/message` · `fuckmp-ui/message/composable` | `native` + 静态 composable | `v-model:show`、`type`、`content`、`closable`、`safeAreaInsetTop`、`topOffset`；`useMessage(defaultDuration)` | 顶部胶囊下滑淡入与两阶段上滑退场 | [README](../src/message/README.md) · [最小用法](../src/message/demo.md) |
| `NModal` + `useModal` | `fuckmp-ui/modal` · `fuckmp-ui/modal/composable` | `native` + 静态 composable | `v-model:show`、`preset`、`type`、`title`、`content`、`positiveText`、`negativeText`、`bordered`、`loading`；`useModal()` | `<page-container>` 模态框 + `useModal().create` 命令式唤起 | [README](../src/modal/README.md) · [最小用法](../src/modal/demo.md) |
| `NNotification` + `useNotification` | `fuckmp-ui/notification` · `fuckmp-ui/notification/composable` | `native` + 静态 composable | `v-model:show`、`type`、`title`、`description`、`content`、`meta`、`closable`、`placement`、`inline`；`useNotification()` | 多层级富通知悬浮卡片 `.24s` 滑入与双阶段渐隐退场 | [README](../src/notification/README.md) · [最小用法](../src/notification/demo.md) |
| `NPopconfirm` | `fuckmp-ui/popconfirm` | `native` | `v-model:show`、`content`、`placement`、`positiveText`、`negativeText`、`showIcon`、`showArrow`、`type`、`disabled`、`width` | 就近弹出轻量二次确认气泡，不抢占全屏 `<page-container>` | [README](../src/popconfirm/README.md) · [最小用法](../src/popconfirm/demo.md) |
| `NPopover` | `fuckmp-ui/popover` | `native` | `v-model:show`、`title`、`content`、`placement`、`theme`、`trigger`、`showArrow`、`disabled`、`width` | 亮暗双色通用浮层气泡与透明点击外部关闭遮罩 | [README](../src/popover/README.md) · [最小用法](../src/popover/demo.md) |
| `NPopselect` | `fuckmp-ui/popselect` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`placement`、`scrollable`、`maxHeight`、`disabled`、`width` | 就近弹出单选/多选快捷筛选菜单 | [README](../src/popselect/README.md) · [最小用法](../src/popselect/demo.md) |
| `NProgress` | `fuckmp-ui/progress` | `native` | `type`（`'line' \| 'circle' \| 'dashboard'`）、`percentage`、`status`、`processing`、`strokeWidth`、`gapDegree` | 线形流光 + 纯 CSS `conic-gradient` 双引擎圆环/仪表盘 | [README](../src/progress/README.md) · [最小用法](../src/progress/demo.md) |
| `NResult` | `fuckmp-ui/result` | `native` | `status`、`title`、`description`、`size` | Skyline 兼容状态结果反馈页 | [README](../src/result/README.md) · [最小用法](../src/result/demo.md) |
| `NSkeleton` | `fuckmp-ui/skeleton` | `native` | `text`、`repeat`、`animated`、`round`、`circle`、`sharp`、`size`、`width`、`height` | `1.6s` 呼吸闪烁脉冲骨架占位 | [README](../src/skeleton/README.md) · [最小用法](../src/skeleton/demo.md) |
| `NSpin` | `fuckmp-ui/spin` | `native` | `show`、`size`、`description` | 双圆裁剪旋转加载环与内容遮罩 | [README](../src/spin/README.md) · [最小用法](../src/spin/demo.md) |
| `NTooltip` | `fuckmp-ui/tooltip` | `native` | `v-model:show`、`content`、`placement`、`trigger`、`showArrow`、`disabled`、`maxWidth`、`duration` | 专职深灰高对比度文字提示气泡，支持 `duration` 自动隐藏 | [README](../src/tooltip/README.md) · [最小用法](../src/tooltip/demo.md) |
| `NWatermark` | `fuckmp-ui/watermark` | `native` | `content`、`fontSize`、`fontColor`、`rotate`、`rows`、`cols`、`xGap`、`yGap`、`selectable` | `z-index` 底层防遮挡旋转矩阵水印 | [README](../src/watermark/README.md) · [最小用法](../src/watermark/demo.md) |

## 6. 上游 Naive UI 非可移植 Web / 废弃目录说明（8 项显式排除）

对照上游 `tusen-ai/naive-ui`（`v2.45.3`）`src/components.ts` 的 100 个导出目录（加 `src/index.ts` 调试目录 `theme-editor`），除上述已 100% 覆盖的 **92 个**可移植目录外，仅以下 **8 个**强绑定浏览器 DOM / 重量级第三方引擎或上游已废弃目录不做伪模拟，并提供明确的小程序原生替代：

| 上游目录 | 上游导出组件 / API | 不移植原因 | 小程序原生替代方案 |
| :--- | :--- | :--- | :--- |
| `discrete` | `createDiscreteApi` | 依赖 `document.body` 动态挂载独立 Vue App 实例 | 使用编译期静态展开的 `useMessage()`、`useDialog()`、`useNotification()`、`useLoadingBar()`、`useModal()` |
| `element` | `NElement` | 将 CSS 变量注入任意动态 HTML 标签名（`tag="span"`） | 直接读取 `NConfigProvider` 下发的 `--fmp-ui-*` CSS 变量 |
| `global-style` | `NGlobalStyle` | 向 `document.body` 全局注入浏览器样式表 | 在小程序 `app.wxss` 或页面根节点统一设置基础字号与背景色 |
| `equation` | `NEquation` | 强依赖浏览器 KaTeX DOM/HTML 排版与 Web 字体文件（超主包体积预算） | 服务端或构建期预渲染公式为 SVG Data URI 后交由 `<NImage>` 展示 |
| `legacy-grid` | `NRow` / `NCol` | Naive UI 上游已标记 Deprecated 的旧版栅格 | 使用零实例编译期内联栅格 `NGrid` + `NGi` |
| `legacy-transfer` | `NLegacyTransfer` | Naive UI 上游已标记 Deprecated 的旧版穿梭框 | 使用移动端自适应分段穿梭框 `NTransfer` |
| `log` | `NLog` | 桌面运维大屏万行终端流控件 | 使用 `NCode`（代码高亮）+ `NVirtualList`（千行虚拟滚动）组合 |
| `split` | `NSplit` | 桌面端鼠标拖拽分栏分割条，手机窄屏无实用交互空间 | 使用 `NTabs`、`NDrawer` 或 `NLayout` + `NLayoutSider` 折叠侧栏 |
