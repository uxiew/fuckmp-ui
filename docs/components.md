# FuckMP UI 组件总览与 API 速查索引

`fuckmp-ui` 当前提供 **62 个**面向原生微信小程序（WebView + Skyline `glass-easel` 双引擎）的 Vue 3 `<script setup lang="ts">` 组件及 1 个编译期静态展开的命令式组合式函数 `useMessage()`。

- **按需导入组件**：`import NButton from 'fuckmp-ui/button'`
- **按需导入公开类型**：`import type { ButtonProps } from 'fuckmp-ui/button/types'`
- **导入静态 Composable**：`import { useMessage } from 'fuckmp-ui/message/composable'`
- **AI 编码技能（Agent Skills）**：详见 `skills/fuckmp-ui/SKILL.md`
- **视觉与动效规范**：详见 [Naive UI 视觉、动效与小程序双引擎适配规范](./naive-ui-parity-and-motion.md)
- **组件开发与构建约定**：详见 [UI 组件开发指南](./authoring.md) 与 [协同演进路线图](./roadmap.md)

## 1. 基础与布局（6）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NButton` | `fuckmp-ui/button` | `native` | `type`、`size`、`secondary`、`quaternary`、`strong`、`ghost`、`dashed`、`text`、`bordered`、`round`、`circle`、`color`、`textColor`、`iconPlacement`、`block`、`loading`、`disabled` | 视图线程零 `setData` 波纹光晕扩散、`.25s` 色彩过渡、Skyline 安全双圆裁剪旋转环、`fmp-host-style-expr` 满宽宿主 | [README](../src/button/README.md) · [最小用法](../src/button/demo.md) |
| `NConfigProvider` | `fuckmp-ui/config-provider` | `native` | `theme`（`'light' \| 'dark'`）、`size`、`disabled`、`primaryColor`、`infoColor`、`successColor`、`warningColor`、`errorColor`、`borderRadius` | 作用域 `--fmp-ui-*` CSS 变量与原生 `relations` 级联同步，亮暗主题 `.25s` 平滑切换 | [README](../src/config-provider/README.md) · [最小用法](../src/config-provider/demo.md) |
| `NSpace` | `fuckmp-ui/space` | `inline` | `size`（`'small' \| 'medium' \| 'large' \| number`）、`vertical`、`justify`、`align`、`wrap`、`reverse` | 编译期零自定义组件实例内联展开为原生 Flex `<view>` | [README](../src/space/README.md) · [最小用法](../src/space/demo.md) |
| `NDivider` | `fuckmp-ui/divider` | `inline` | `dashed`、`vertical`、`titlePlacement`（`'left' \| 'center' \| 'right'`） | 编译期零组件实例内联展开，对齐 Naive UI `rgb(239, 239, 245)` 分割线色 | [README](../src/divider/README.md) · [最小用法](../src/divider/demo.md) |
| `NGrid` | `fuckmp-ui/grid` | `inline` | `cols`、`xGap`、`yGap`、`collapsed` | 编译期零实例内联双引擎 Flex 折行栅格，负半边距补偿彻底规避 Skyline 无 CSS Grid 限制 | [README](../src/grid/README.md) · [最小用法](../src/grid/demo.md) |
| `NGi` | `fuckmp-ui/gi` | `inline` | `span`、`cols`、`offset`、`xGap`、`suffix` | 编译期静态百分比算术折叠（零 WXS 开销），支持偏移列与 `suffix` 行尾靠右吸附 | [README](../src/gi/README.md) · [最小用法](../src/gi/demo.md) |

## 2. 导航（8）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NNavBar` | `fuckmp-ui/nav-bar` | `native` | `title`、`backText`、`showBack`、`bordered`、`safeAreaInsetTop`、`capsulePadding`、`autoNavigateBack`、`height` | 自动读取状态栏安全区与右上角胶囊尺寸，原生适配 Skyline 自定义顶栏 | [README](../src/nav-bar/README.md) · [最小用法](../src/nav-bar/demo.md) |
| `NTabs` | `fuckmp-ui/tabs` | `native` | `v-model:value`、`options`、`type`（`'line' \| 'bar' \| 'card' \| 'segment'`）、`size`、`justifyContent`、`animated` | `useTemplateRef` 实测平滑滑动底部指示条与 `segment` 胶囊滑块 + 面板淡入过渡 | [README](../src/tabs/README.md) · [最小用法](../src/tabs/demo.md) |
| `NSteps` | `fuckmp-ui/steps` | `native` | `v-model:current`、`status`（`'process' \| 'finish' \| 'error' \| 'wait'`）、`vertical`、`size` | 基于静态 `provide/inject` 编译为微信原生 `relations` 驱动子步骤同步 | [README](../src/steps/README.md) · [最小用法](../src/steps/demo.md) |
| `NStep` | `fuckmp-ui/step` | `native` | `index`、`title`、`description`、`status`、`clickable`、`disabled`、`last` | 圆章指示器、连接线与标题颜色 `.25s` 平滑流转，`last` 末项弹性收尾 | [README](../src/step/README.md) · [最小用法](../src/step/demo.md) |
| `NPagination` | `fuckmp-ui/pagination` | `native` | `v-model:page`、`pageCount`、`itemCount`、`pageSize`、`pageSlot`、`simple`、`size`、`disabled`、`prevText`、`nextText` | 页码按钮描边/激活态 `.2s` 过渡、按压反馈与省略号窗口自动折叠 | [README](../src/pagination/README.md) · [最小用法](../src/pagination/demo.md) |
| `NBreadcrumb` | `fuckmp-ui/breadcrumb` | `native` | `separator` | 原生 `relations` 向子级 `NBreadcrumbItem` 统一下发分隔符，支持窄屏自然换行 | [README](../src/breadcrumb/README.md) · [最小用法](../src/breadcrumb/demo.md) |
| `NBreadcrumbItem` | `fuckmp-ui/breadcrumb-item` | `native` | `label`、`separator`、`href`、`clickable`、`disabled`、`last` | 零 `setData` `hover-class` 浅绿圆角按压高亮，支持 `wx.navigateTo` 路由跳转 | [README](../src/breadcrumb-item/README.md) · [最小用法](../src/breadcrumb-item/demo.md) |
| `NBackTop` | `fuckmp-ui/back-top` | `native` | `v-model:show`、`scrollTop`、`visibilityHeight`、`right`、`bottom`、`duration` | 常驻节点 `scale + opacity` `.24s` 浮现，同时兼容 `wx.pageScrollTo` 与 Skyline `<scroll-view>` | [README](../src/back-top/README.md) · [最小用法](../src/back-top/demo.md) |

## 3. 表单（16）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NForm` | `fuckmp-ui/form` | `native` | `model`、`rules`、`disabled`、`size`、`labelPlacement`、`labelWidth`、`labelAlign`、`showRequireMark`；暴露 `validate()` / `restoreValidation()` | 三层原生 `relations` 同步下发状态，`wx://component-export` 强类型实例校验 | [README](../src/form/README.md) · [最小用法](../src/form/demo.md) |
| `NFormItem` | `fuckmp-ui/form-item` | `native` | `label`、`path`、`rule`、`required`、`disabled`、`feedback`、`validationStatus`、`showFeedback`、`showLabel`、`showRequireMark`、`size`、`labelPlacement`、`labelWidth`、`labelAlign` | 校验错误/反馈文案 `fadeDown` 入场动画与色彩过渡，自动联动子表单控件 | [README](../src/form-item/README.md) · [最小用法](../src/form-item/demo.md) |
| `NInput` | `fuckmp-ui/input` | `native` | `v-model:value`、`type`（`'text' \| 'password' \| 'textarea'`）、`size`、`status`、`placeholder`、`clearable`、`round`、`maxlength`、`showCount`、`disabled`、`readonly` | 聚焦主色描边与单层外发光环 `.25s` 过渡、清除按钮按压重聚焦守卫 | [README](../src/input/README.md) · [最小用法](../src/input/demo.md) |
| `NInputNumber` | `fuckmp-ui/input-number` | `native` | `v-model:value`、`min`、`max`、`step`、`precision`、`size`、`status`、`showButton`、`buttonPlacement`（`'right' \| 'both'`）、`placeholder`、`disabled`、`readonly` | 聚焦外发光环 `.25s` 过渡、步进按钮按压过渡、小数浮点误差自动消除 | [README](../src/input-number/README.md) · [最小用法](../src/input-number/demo.md) |
| `NSwitch` | `fuckmp-ui/switch` | `native` | `v-model:value`、`checkedValue`、`uncheckedValue`、`rubberBand`、`round`、`size`、`loading`、`disabled` | 滑块位移与轨道变色 `.3s` 过渡、按压橡皮筋拉宽、Skyline 安全双圆加载环 | [README](../src/switch/README.md) · [最小用法](../src/switch/demo.md) |
| `NCheckbox` | `fuckmp-ui/checkbox` | `native` | `v-model:checked`、`value`、`label`、`indeterminate`、`checkedValue`、`uncheckedValue`、`size`、`disabled` | 常驻勾号/半选横杠 `scale(0.45) -> 1` + `opacity` `.2s` 过渡与按压光晕 | [README](../src/checkbox/README.md) · [最小用法](../src/checkbox/demo.md) |
| `NCheckboxGroup` | `fuckmp-ui/checkbox-group` | `native` | `v-model:value`、`min`、`max`、`disabled` | 原生 `relations` 组状态同步，达到 `min` / `max` 上下界时自动联动子项禁用态 | [README](../src/checkbox-group/README.md) · [最小用法](../src/checkbox-group/demo.md) |
| `NRadio` | `fuckmp-ui/radio` | `native` | `v-model:checked`、`value`、`label`、`size`、`disabled` | 常驻圆点 `scale(0.35) -> 1` + `opacity` `.2s` 缩放过渡与按压光晕 | [README](../src/radio/README.md) · [最小用法](../src/radio/demo.md) |
| `NRadioGroup` | `fuckmp-ui/radio-group` | `native` | `v-model:value`、`disabled` | 原生 `relations` 单选互斥同步与整组禁用下发 | [README](../src/radio-group/README.md) · [最小用法](../src/radio-group/demo.md) |
| `NSelect` | `fuckmp-ui/select` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | 触发框激活发光环、右侧箭头 `180deg` 旋转过渡、`<page-container>` 底部圆角弹层 | [README](../src/select/README.md) · [最小用法](../src/select/demo.md) |
| `NCascader` | `fuckmp-ui/cascader` | `native` | `v-model:value`、`v-model:show`、`options`、`checkStrategy`（`'all' \| 'child'`）、`separator`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | 箭头 `180deg` 旋转过渡、面包屑层级切换过渡、WXS `join` 零运行时路径拼接 | [README](../src/cascader/README.md) · [最小用法](../src/cascader/demo.md) |
| `NDatePicker` | `fuckmp-ui/date-picker` | `native` | `v-model:value`、`v-model:show`、`type`（`'date' \| 'year-month' \| 'year'`）、`minYear`、`maxYear`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | 激活态发光环与箭头旋转、原生 `<picker-view v-model>` 多列滚轮及闰年联动 | [README](../src/date-picker/README.md) · [最小用法](../src/date-picker/demo.md) |
| `NTimePicker` | `fuckmp-ui/time-picker` | `native` | `v-model:value`、`v-model:show`、`showSeconds`、`hourStep`、`minuteStep`、`secondStep`、`clearable`、`placeholder`、`title`、`size`、`status`、`disabled` | 激活态发光环与箭头旋转、原生 `<picker-view v-model>` 时/分/秒步进滚轮 | [README](../src/time-picker/README.md) · [最小用法](../src/time-picker/demo.md) |
| `NRate` | `fuckmp-ui/rate` | `native` | `v-model:value`、`count`、`allowHalf`、`clearable`、`size`、`color`、`readonly`、`disabled` | 左右半星触控评分、点选星级双相位缩放弹跳 `@keyframes`、WXS `range` 动态渲染 | [README](../src/rate/README.md) · [最小用法](../src/rate/demo.md) |
| `NSlider` | `fuckmp-ui/slider` | `native` | `v-model:value`、`min`、`max`、`step`、`showTooltip`、`activeColor`、`backgroundColor`、`blockSize`、`disabled` | 原生 `<slider>` 跟手拖动、实时数值徽标拖拽态放大高亮过渡 | [README](../src/slider/README.md) · [最小用法](../src/slider/demo.md) |
| `NUpload` | `fuckmp-ui/upload` | `native` | `v-model:file-list`、`max`、`multiple`、`accept`（`'image' \| 'video' \| 'media'`）、`showRemoveButton`、`triggerText`、`disabled` | 新增附件卡片缩放淡入 `@keyframes`、触发框按压高亮、封装 `wx.chooseMedia` 与大图预览 | [README](../src/upload/README.md) · [最小用法](../src/upload/demo.md) |

## 4. 数据展示（21）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NAvatar` | `fuckmp-ui/avatar` | `native` | `src`、`size`（`'small' \| 'medium' \| 'large' \| number`）、`round`、`color` | 图片 `aspectFill` 裁剪与文字占位回退，对齐 Naive UI `34px` 中号高度 | [README](../src/avatar/README.md) · [最小用法](../src/avatar/demo.md) |
| `NBadge` | `fuckmp-ui/badge` | `native` | `value`、`max`、`dot`、`processing`、`show`、`showZero`、`type` | 显隐 `scale` + `opacity` 弹出收起过渡、`processing` 呼吸脉冲波纹外环 | [README](../src/badge/README.md) · [最小用法](../src/badge/demo.md) |
| `NCalendar` | `fuckmp-ui/calendar` | `native` | `v-model:value`、`minDate`、`maxDate`、`readonly`、`showTodayButton`、`firstDayOfWeek`、`todayText` | 双引擎 `14.2857%` Flex 42 格月历面板、纯算术闰年星期推导与选中圆章 `.2s` 过渡 | [README](../src/calendar/README.md) · [最小用法](../src/calendar/demo.md) |
| `NCard` | `fuckmp-ui/card` | `native` | `title`、`size`（`'small' \| 'medium' \| 'large' \| 'huge'`）、`bordered`、`embedded`、`closable` | 关闭按钮两阶段 `closing` 缩放淡出退场动画，支持 5 个标准内容插槽 | [README](../src/card/README.md) · [最小用法](../src/card/demo.md) |
| `NCarousel` | `fuckmp-ui/carousel` | `native` | `v-model:current-index`、`slides`、`autoplay`、`interval`、`duration`、`loop`、`direction`、`showDots`、`dotType`、`dotPlacement`、`showArrow`、`height` | 原生 `<swiper>` 硬件滑动 + Naive UI `16px -> 24px` 胶囊指示条 `.3s` 伸缩过渡 | [README](../src/carousel/README.md) · [最小用法](../src/carousel/demo.md) |
| `NCollapse` | `fuckmp-ui/collapse` | `native` | `v-model:expanded-names`、`accordion`、`bordered`、`arrowPlacement`（`'left' \| 'right'`）、`disabled` | 原生 `relations` 协调多开或手风琴单开并向下透传 `arrowPlacement` / `disabled` | [README](../src/collapse/README.md) · [最小用法](../src/collapse/demo.md) |
| `NCollapseItem` | `fuckmp-ui/collapse-item` | `native` | `name`、`title`、`arrowPlacement`、`disabled` | 箭头 `.2s` `90deg` 旋转 + `useTemplateRef` 实测正文高度 `max-height` 平滑展开收起 | [README](../src/collapse-item/README.md) · [最小用法](../src/collapse-item/demo.md) |
| `NDataTable` | `fuckmp-ui/data-table` | `native` | `columns`、`data`、`rowKey`、`bordered`、`striped`、`singleLine`、`size`、`loading`、`emptyText`、`maxHeight` | `<scroll-view scroll-x enable-flex>` 双引擎横向滚动表格、斑马纹与双圆加载遮罩 | [README](../src/data-table/README.md) · [最小用法](../src/data-table/demo.md) |
| `NDescriptions` | `fuckmp-ui/descriptions` | `native` | `title`、`column`、`bordered`、`labelPlacement`、`labelAlign`、`size`、`separator` | `#fafafc` 标签底色 + `#efeff5` 细线边框详情网格，原生 `relations` 同步子单元格 | [README](../src/descriptions/README.md) · [最小用法](../src/descriptions/demo.md) |
| `NDescriptionsItem` | `fuckmp-ui/descriptions-item` | `native` | `label`、`value`、`span`、`cols` | `:fmp-host-style` 编译期静态百分比跨列折叠，支持插槽嵌入徽标与标签 | [README](../src/descriptions-item/README.md) · [最小用法](../src/descriptions-item/demo.md) |
| `NEllipsis` | `fuckmp-ui/ellipsis` | `native` | `v-model:expanded`、`text`、`lineClamp`、`expandTrigger` | 原生 `<text :max-lines>` + `-webkit-line-clamp` 双引擎真省略号与点击展开/收起 | [README](../src/ellipsis/README.md) · [最小用法](../src/ellipsis/demo.md) |
| `NEmpty` | `fuckmp-ui/empty` | `native` | `description`、`showDescription`、`showIcon`、`size` | 轻量空状态占位排版，支持 `#icon`、默认描述与 `#extra` 操作插槽 | [README](../src/empty/README.md) · [最小用法](../src/empty/demo.md) |
| `NImage` | `fuckmp-ui/image` | `native` | `src`、`fallbackSrc`、`previewSrc`、`previewDisabled`、`objectFit`、`width`、`height`、`round`、`radius`、`lazy`、`alt` | `@load` `.28s` 柔和渐显、失败自动切换 `fallbackSrc` 与点击 `wx.previewImage` 预览 | [README](../src/image/README.md) · [最小用法](../src/image/demo.md) |
| `NList` | `fuckmp-ui/list` | `native` | `bordered`、`hoverable`、`clickable`、`showDivider` | 原生 `relations` 向子级 `NListItem` 统一下发分割线与点击反馈配置 | [README](../src/list/README.md) · [最小用法](../src/list/demo.md) |
| `NListItem` | `fuckmp-ui/list-item` | `native` | `title`、`description`、`clickable`、`showArrow`、`disabled` | 视图线程 `hover-class` 按压底色 `.2s` 平滑过渡，支持 `#prefix` / `#suffix` | [README](../src/list-item/README.md) · [最小用法](../src/list-item/demo.md) |
| `NNumberAnimation` | `fuckmp-ui/number-animation` | `native` | `from`、`to`、`duration`、`precision`、`showSeparator`、`active`、`localeSeparator`；暴露 `play()` | Naive UI 五次缓出曲线（`1-(1-t)^5`）数字滚动、确定性千分位与卸载期定时器自动回收 | [README](../src/number-animation/README.md) · [最小用法](../src/number-animation/demo.md) |
| `NStatistic` | `fuckmp-ui/statistic` | `native` | `label`、`value`、`prefix`、`suffix`、`tabularNums` | `tabular-nums` 等宽数字排版，可与默认插槽中的 `NNumberAnimation` 无缝组合 | [README](../src/statistic/README.md) · [最小用法](../src/statistic/demo.md) |
| `NTag` | `fuckmp-ui/tag` | `native` | `v-model:checked`、`type`、`size`、`round`、`bordered`、`checkable`、`closable`、`disabled` | `checkable` 选中底色/字色 `.2s` 平滑切换与关闭按钮按压反馈 | [README](../src/tag/README.md) · [最小用法](../src/tag/demo.md) |
| `NTimeline` | `fuckmp-ui/timeline` | `native` | `horizontal`、`size`、`iconSize` | 原生 `relations` 驱动纵向/横向时间轴及圆环尺寸下发 | [README](../src/timeline/README.md) · [最小用法](../src/timeline/demo.md) |
| `NTimelineItem` | `fuckmp-ui/timeline-item` | `native` | `type`、`title`、`content`、`time`、`lineType`、`color`、`last` | 五种 Naive UI 语义空心圆环 `.25s` 变色过渡与实线/虚线轴线 | [README](../src/timeline-item/README.md) · [最小用法](../src/timeline-item/demo.md) |
| `NTree` | `fuckmp-ui/tree` | `native` | `v-model:expanded-keys`、`v-model:selected-keys`、`v-model:checked-keys`、`data`、`selectable`、`multiple`、`checkable`、`accordion`、`pattern`、`indent` | 单层拍平零递归架构（严守 `< 1,000` 节点上限）、箭头 `90deg` 旋转与复选框缩放过渡 | [README](../src/tree/README.md) · [最小用法](../src/tree/demo.md) |

## 5. 反馈（11）

| 组件 | 按需导入子路径 | 编译模式 | 核心 `v-model` / Props | 动效与小程序特性 | 组件文档与示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NAlert` | `fuckmp-ui/alert` | `native` | `title`、`type`（`'default' \| 'info' \| 'success' \| 'warning' \| 'error'`）、`closable`、`bordered`、`showIcon` | 关闭触发两阶段 `180ms` 上移淡出 `@keyframes` 后卸载，配色对齐 Naive UI 浅色提示条 | [README](../src/alert/README.md) · [最小用法](../src/alert/demo.md) |
| `NModal` | `fuckmp-ui/modal` | `native` | `v-model:show`、`preset`（`'dialog' \| 'card'`）、`type`、`title`、`content`、`positiveText`、`negativeText`、`bordered`、`loading`、`closable`、`maskClosable`、`position`、`round` | `<page-container :duration="240">` + 居中弹窗 `fadeInScaleUp` 缩放淡入 + `loading` 双圆旋转环 | [README](../src/modal/README.md) · [最小用法](../src/modal/demo.md) |
| `NDrawer` | `fuckmp-ui/drawer` | `native` | `v-model:show`、`placement`（`'right' \| 'left' \| 'top' \| 'bottom'`）、`title`、`width`、`height`、`closable`、`maskClosable`、`round` | `<page-container :duration="260">` 四向滑入滑出与左侧抽屉滑入关键帧 | [README](../src/drawer/README.md) · [最小用法](../src/drawer/demo.md) |
| `NActionSheet` | `fuckmp-ui/action-sheet` | `native` | `v-model:show`、`title`、`description`、`options`、`cancelText`、`showCancel`、`closeOnSelect`、`maskClosable` | `<page-container :duration="240">` 底部圆角弹层 + 动作项按压底色平滑过渡 | [README](../src/action-sheet/README.md) · [最小用法](../src/action-sheet/demo.md) |
| `NMessage` + `useMessage` | `fuckmp-ui/message` · `fuckmp-ui/message/composable` | `native` + 静态 composable | `v-model:show`、`type`、`content`、`closable`、`safeAreaInsetTop`、`topOffset`；`useMessage(defaultDuration)` | 顶部胶囊下滑淡入 `@keyframes` + 两阶段 `closing` 上滑淡出退场 + 状态栏安全区自适应 | [README](../src/message/README.md) · [最小用法](../src/message/demo.md) |
| `NPopover` | `fuckmp-ui/popover` | `native` | `v-model:show`、`title`、`content`、`placement`、`theme`（`'light' \| 'dark'`）、`trigger`、`showArrow`、`disabled`、`width` | 同时覆盖亮色 Popover 与暗色 Tooltip，两阶段 `closing` 进出场渐隐与菱形箭头定位 | [README](../src/popover/README.md) · [最小用法](../src/popover/demo.md) |
| `NProgress` | `fuckmp-ui/progress` | `native` | `percentage`、`status`、`processing`、`indicatorPlacement`（`'outside' \| 'inside'`）、`showIndicator`、`height` | 进度条宽度 `.3s` 缓动推进、`processing` 流光扫光动画、内嵌百分比自适应轨道高度 | [README](../src/progress/README.md) · [最小用法](../src/progress/demo.md) |
| `NResult` | `fuckmp-ui/result` | `native` | `status`（`'info' \| 'success' \| 'warning' \| 'error' \| '404' \| '403' \| '500'`）、`title`、`description`、`size` | Skyline 兼容纯填充状态圆章与 `#footer` 行动区插槽 | [README](../src/result/README.md) · [最小用法](../src/result/demo.md) |
| `NSkeleton` | `fuckmp-ui/skeleton` | `native` | `text`、`repeat`、`animated`、`round`、`circle`、`sharp`、`size`、`width`、`height` | `1.6s` 呼吸闪烁脉冲 `@keyframes` 与 WXS `range(repeatCount)` 多行渲染 | [README](../src/skeleton/README.md) · [最小用法](../src/skeleton/demo.md) |
| `NSpin` | `fuckmp-ui/spin` | `native` | `show`、`size`、`description` | 遮罩淡入 `@keyframes`、包裹内容透明度平滑衰减、Skyline 安全双圆裁剪旋转环 | [README](../src/spin/README.md) · [最小用法](../src/spin/demo.md) |
| `NWatermark` | `fuckmp-ui/watermark` | `native` | `content`、`fontSize`、`fontColor`、`rotate`、`rows`、`cols`、`xGap`、`yGap`、`selectable` | `z-index` 底层矩阵旋转水印，零 `pointer-events` 依赖且 100% 不阻挡内部交互 | [README](../src/watermark/README.md) · [最小用法](../src/watermark/demo.md) |
