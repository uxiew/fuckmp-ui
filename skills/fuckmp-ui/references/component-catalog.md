# 129 组件速查与映射表（FuckMP UI）

## 目录

- [基础、排版与布局组件（33）](#基础排版与布局组件33)
- [导航组件（15）](#导航组件15)
- [表单与数据录入组件（28）](#表单与数据录入组件28)
- [数据展示组件（35）](#数据展示组件35)
- [反馈与浮层组件（18）](#反馈与浮层组件18)
- [上游非可移植 Web 组件替代对照（8 项）](#上游非可移植-web-组件替代对照8-项)

## 基础、排版与布局组件（33）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NA` | `fuckmp-ui/a` | `inline` | `href`、`openType`、`underline` |
| `NBlockquote` | `fuckmp-ui/blockquote` | `inline` | `alignText` |
| `NButton` | `fuckmp-ui/button` | `native` | `type`、`size`、`secondary`、`quaternary`、`strong`、`ghost`、`dashed`、`text`、`round`、`circle`、`color`、`textColor`、`block`、`loading`、`disabled`、`@click` |
| `NButtonGroup` | `fuckmp-ui/button-group` | `inline` | `vertical`、`size` |
| `NConfigProvider` | `fuckmp-ui/config-provider` | `native` | `theme`、`themeOverrides`（`common.*`）、`size`、`disabled`、`primaryColor`..`borderRadius` |
| `NDivider` | `fuckmp-ui/divider` | `native` | `dashed`、`vertical`、`titlePlacement`（`'left' \| 'center' \| 'right'`） |
| `NFlex` | `fuckmp-ui/flex` | `inline` | `vertical`、`justify`、`align`、`wrap`、`inline`、`size` |
| `NFloatButton` | `fuckmp-ui/float-button` | `native` | `shape`、`type`、`width`、`height`、`right`、`bottom`、`position`、`icon`、`description`、`@click` |
| `NFloatButtonGroup` | `fuckmp-ui/float-button-group` | `native` | `shape`、`position`、`right`、`bottom`、`gap` |
| `NGi` | `fuckmp-ui/gi` | `inline` | `span`（默认 `1`）、`cols`（默认 `24`）、`offset`、`xGap`、`suffix` |
| `NGradientText` | `fuckmp-ui/gradient-text` | `native` | `text`、`type`、`size`、`deg`、`from`、`to`（Skyline 自动安全回退语义实色） |
| `NGrid` | `fuckmp-ui/grid` | `inline` | `cols`（默认 `24`）、`xGap`、`yGap`、`collapsed` |
| `NH1` | `fuckmp-ui/h1` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` |
| `NH2` | `fuckmp-ui/h2` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` |
| `NH3` | `fuckmp-ui/h3` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` |
| `NH4` | `fuckmp-ui/h4` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` |
| `NH5` | `fuckmp-ui/h5` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` |
| `NH6` | `fuckmp-ui/h6` | `inline` | `type`、`prefix`（`'bar'`）、`alignText` |
| `NHr` | `fuckmp-ui/hr` | `inline` | `dashed` |
| `NIcon` | `fuckmp-ui/icon` | `native` | `name`、`src`、`size`、`color`、`depth` |
| `NIconWrapper` | `fuckmp-ui/icon-wrapper` | `native` | `size`、`borderRadius`、`color`、`iconColor` |
| `NLayout` | `fuckmp-ui/layout` | `inline` | `hasSider`、`embedded` |
| `NLayoutContent` | `fuckmp-ui/layout-content` | `inline` | `embedded` |
| `NLayoutFooter` | `fuckmp-ui/layout-footer` | `inline` | `bordered`、`inverted` |
| `NLayoutHeader` | `fuckmp-ui/layout-header` | `inline` | `bordered`、`inverted` |
| `NLayoutSider` | `fuckmp-ui/layout-sider` | `native` | `v-model:collapsed`、`width`、`collapsedWidth`、`bordered`、`showTrigger` |
| `NLi` | `fuckmp-ui/li` | `inline` | `marker`（默认 `'•'`） |
| `NOl` | `fuckmp-ui/ol` | `inline` | `alignText` |
| `NP` | `fuckmp-ui/p` | `inline` | `depth`（`1 \| 2 \| 3`） |
| `NScrollbar` | `fuckmp-ui/scrollbar` | `native` | `xScrollable`、`maxHeight`、`height`、`showScrollbar`、`@scroll` |
| `NSpace` | `fuckmp-ui/space` | `inline` | `size`、`vertical`、`justify`、`align`、`wrap`、`reverse` |
| `NText` | `fuckmp-ui/text` | `native` | `type`、`depth`、`strong`、`italic`、`underline`、`delete`、`code`、`selectable` |
| `NUl` | `fuckmp-ui/ul` | `inline` | `alignText` |

## 导航组件（15）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NAffix` | `fuckmp-ui/affix` | `native` | `top`、`bottom`、`position`、`fixed`、`zIndex`、`background`、`bordered`、`@change` |
| `NAnchor` | `fuckmp-ui/anchor` | `native` | `v-model:value`、`items`、`type`（`'rail' \| 'block'`）、`showRail`、`showBackground`、`affix`、`top`、`@change` |
| `NAnchorLink` | `fuckmp-ui/anchor-link` | `native` | `title`、`href`、`indent`、`active`、`disabled`、`@click` |
| `NBackTop` | `fuckmp-ui/back-top` | `native` | `v-model:show`、`scrollTop`、`visibilityHeight`、`right`、`bottom`、`duration`、`@click` |
| `NBreadcrumb` | `fuckmp-ui/breadcrumb` | `native` | `separator`（默认 `'/'`） |
| `NBreadcrumbItem` | `fuckmp-ui/breadcrumb-item` | `native` | `label`、`separator`、`href`、`clickable`、`disabled`、`last`、`@click` |
| `NDropdown` | `fuckmp-ui/dropdown` | `native` | `v-model:show`、`options`（支持 `divider` / `group` / `danger`）、`placement`、`trigger`、`width`、`@select` |
| `NMenu` | `fuckmp-ui/menu` | `native` | `v-model:value`、`v-model:expanded-keys`、`options`、`mode`（`'vertical' \| 'horizontal'`）、`accordion`、`collapsed`、`inverted`、`@select` |
| `NNavBar` | `fuckmp-ui/nav-bar` | `native` | `title`、`backText`、`showBack`、`bordered`、`safeAreaInsetTop`、`capsulePadding`、`autoNavigateBack`、`@back` |
| `NPageHeader` | `fuckmp-ui/page-header` | `native` | `title`、`subtitle`、`backText`、`showBack`、`extra`、`bordered`、`@back` |
| `NPagination` | `fuckmp-ui/pagination` | `native` | `v-model:page`、`pageCount`、`itemCount`、`pageSize`、`pageSlot`、`simple`、`size`、`disabled` |
| `NStep` | `fuckmp-ui/step` | `native` | `index`、`title`、`description`、`status`、`clickable`、`disabled`、`last` |
| `NSteps` | `fuckmp-ui/steps` | `native` | `v-model:current`、`status`、`vertical`、`size`、`@change` |
| `NTabPane` | `fuckmp-ui/tab-pane` | `native` | `name`、`tab`、`disabled`、`closable`、`displayDirective`（`'if' \| 'show' \| 'show:lazy'`） |
| `NTabs` | `fuckmp-ui/tabs` | `native` | `v-model:value`、`defaultValue`、`options`、`type`、`size`、`closable`、`addable`、`animated` |

## 表单与数据录入组件（28）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NAutoComplete` | `fuckmp-ui/auto-complete` | `native` | `v-model:value`、`options`、`placeholder`、`clearable`、`size`、`status`、`showEmpty`、`@select` |
| `NCascader` | `fuckmp-ui/cascader` | `native` | `v-model:value`、`v-model:show`、`options`、`checkStrategy`、`separator`、`clearable` |
| `NCheckbox` | `fuckmp-ui/checkbox` | `native` | `v-model:checked`、`value`、`label`、`indeterminate`、`checkedValue`、`uncheckedValue`、`disabled` |
| `NCheckboxGroup` | `fuckmp-ui/checkbox-group` | `native` | `v-model:value`、`min`、`max`、`disabled` |
| `NColorPicker` | `fuckmp-ui/color-picker` | `native` | `v-model:value`、`v-model:show`、`swatches`、`showAlpha`、`size`、`disabled`、`@change`、`@complete` |
| `NDatePicker` | `fuckmp-ui/date-picker` | `native` | `v-model:value`（`'YYYY-MM-DD'`）、`v-model:show`、`type`、`minYear`、`maxYear` |
| `NDynamicInput` | `fuckmp-ui/dynamic-input` | `native` | `v-model:value`、`preset`（`'input' \| 'pair'`）、`min`、`max`、`showSortButton`、`createButtonText` |
| `NDynamicTags` | `fuckmp-ui/dynamic-tags` | `native` | `v-model:value`、`max`、`size`、`type`、`closable`、`round`、`addText` |
| `NForm` | `fuckmp-ui/form` | `native` | `model`、`rules`、`disabled`、`size`、`labelPlacement`；暴露 `validate()`、`restoreValidation()` |
| `NFormItemGi` | `fuckmp-ui/form-item-gi` | `native` | `span`、`cols`、`offset`、`xGap`、`suffix` + 全部 `NFormItem` 属性 |
| `NFormItem` | `fuckmp-ui/form-item` | `native` | `label`、`path`、`rule`、`required`、`feedback`、`validationStatus`、`showRequireMark` |
| `NInput` | `fuckmp-ui/input` | `native` | `v-model:value`、`type`、`placeholder`、`clearable`、`maxlength`、`showCount`、`round`、`disabled` |
| `NInputGroup` | `fuckmp-ui/input-group` | `inline` | `compact` |
| `NInputGroupLabel` | `fuckmp-ui/input-group-label` | `inline` | `size`、`bordered` |
| `NInputNumber` | `fuckmp-ui/input-number` | `native` | `v-model:value`、`min`、`max`、`step`、`precision`、`showButton`、`buttonPlacement` |
| `NInputOtp` | `fuckmp-ui/input-otp` | `native` | `v-model:value`、`length`、`mask`、`type`、`size`、`status`、`block`、`gap`、`@finish` |
| `NMention` | `fuckmp-ui/mention` | `native` | `v-model:value`、`options`、`prefix`、`separator`、`type`、`clearable`、`@select`、`@search` |
| `NRadio` | `fuckmp-ui/radio` | `native` | `v-model:checked`、`value`、`label`、`size`、`disabled` |
| `NRadioButton` | `fuckmp-ui/radio-button` | `native` | `v-model:checked`、`value`、`label`、`size`、`disabled`（自动联动 `NRadioGroup`） |
| `NRadioGroup` | `fuckmp-ui/radio-group` | `native` | `v-model:value`、`disabled` |
| `NRate` | `fuckmp-ui/rate` | `native` | `v-model:value`、`count`、`allowHalf`、`clearable`、`color`、`readonly`、`disabled` |
| `NSelect` | `fuckmp-ui/select` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`clearable`、`placeholder`、`title` |
| `NSlider` | `fuckmp-ui/slider` | `native` | `v-model:value`、`min`、`max`、`step`、`showTooltip`、`disabled` |
| `NSwitch` | `fuckmp-ui/switch` | `native` | `v-model:value`、`checkedValue`、`uncheckedValue`、`rubberBand`、`round`、`size`、`loading`、`disabled` |
| `NTimePicker` | `fuckmp-ui/time-picker` | `native` | `v-model:value`、`v-model:show`、`showSeconds`、`hourStep`、`minuteStep` |
| `NTransfer` | `fuckmp-ui/transfer` | `native` | `v-model:value`、`options`、`sourceTitle`、`targetTitle`、`sourceFilterable`、`clearable`、`@change` |
| `NTreeSelect` | `fuckmp-ui/tree-select` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`filterable`、`clearable`、`defaultExpandAll` |
| `NUpload` | `fuckmp-ui/upload` | `native` | `v-model:file-list`、`max`、`multiple`、`accept`、`triggerText` |

## 数据展示组件（35）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NAvatar` | `fuckmp-ui/avatar` | `native` | `src`、`size`、`round`、`color` |
| `NAvatarGroup` | `fuckmp-ui/avatar-group` | `native` | `options`、`max`、`size`、`round`、`expandOnTap`、`@item-click`、`@rest-click` |
| `NBadge` | `fuckmp-ui/badge` | `native` | `value`、`max`、`dot`、`processing`、`show`、`showZero`、`type` |
| `NCalendar` | `fuckmp-ui/calendar` | `native` | `v-model:value`、`minDate`、`maxDate`、`readonly`、`showTodayButton`、`firstDayOfWeek` |
| `NCard` | `fuckmp-ui/card` | `native` | `title`、`size`、`bordered`、`embedded`、`closable`、`@close` |
| `NCarousel` | `fuckmp-ui/carousel` | `native` | `v-model:current-index`、`slides`、`autoplay`、`interval`、`loop`、`dotType`、`height` |
| `NCode` | `fuckmp-ui/code` | `native` | `code`、`language`、`showLineNumbers`、`wordWrap`、`inline`、`trim` |
| `NCollapse` | `fuckmp-ui/collapse` | `native` | `v-model:expanded-names`、`accordion`、`bordered`、`arrowPlacement`、`disabled` |
| `NCollapseItem` | `fuckmp-ui/collapse-item` | `native` | `name`、`title`、`arrowPlacement`、`disabled` |
| `NCollapseTransition` | `fuckmp-ui/collapse-transition` | `native` | `show`、`duration` |
| `NCountdown` | `fuckmp-ui/countdown` | `native` | `duration`、`active`、`precision`、`showDays`、`@finish`；暴露 `reset()` |
| `NDataTable` | `fuckmp-ui/data-table` | `native` | `columns`、`data`、`rowKey`、`bordered`、`striped`、`singleLine`、`loading`、`@row-click` |
| `NDescriptions` | `fuckmp-ui/descriptions` | `native` | `title`、`column`、`bordered`、`labelPlacement`、`labelAlign`、`size` |
| `NDescriptionsItem` | `fuckmp-ui/descriptions-item` | `native` | `label`、`value`、`span`、`cols` |
| `NEllipsis` | `fuckmp-ui/ellipsis` | `native` | `v-model:expanded`、`text`、`lineClamp`、`expandTrigger` |
| `NEmpty` | `fuckmp-ui/empty` | `native` | `description`、`showDescription`、`showIcon`、`size` |
| `NHeatmap` | `fuckmp-ui/heatmap` | `native` | `data`、`weeks`、`colors`、`showWeekLabels`、`showColorIndicator`、`unit`、`@cell-click` |
| `NHighlight` | `fuckmp-ui/highlight` | `native` | `text`、`patterns`、`caseSensitive`、`highlightBackground`、`highlightColor` |
| `NImage` | `fuckmp-ui/image` | `native` | `src`、`fallbackSrc`、`previewSrc`、`previewDisabled`、`objectFit`、`width`、`height`、`round` |
| `NImageGroup` | `fuckmp-ui/image-group` | `native` | `items`、`urls`、`columns`、`gap`、`height`、`radius`、`previewDisabled`、`@preview` |
| `NInfiniteScroll` | `fuckmp-ui/infinite-scroll` | `native` | `distance`、`height`、`loading`、`finished`、`loadingText`、`finishedText`、`@load` |
| `NList` | `fuckmp-ui/list` | `native` | `bordered`、`hoverable`、`clickable`、`showDivider` |
| `NListItem` | `fuckmp-ui/list-item` | `native` | `title`、`description`、`clickable`、`showArrow`、`disabled`、`@click` |
| `NMarquee` | `fuckmp-ui/marquee` | `native` | `text`、`speed`、`paused`、`pauseOnTap`、`gap`、`@pause-change` |
| `NNumberAnimation` | `fuckmp-ui/number-animation` | `native` | `from`、`to`、`duration`、`precision`、`showSeparator`、`active`；暴露 `play()` |
| `NQrCode` | `fuckmp-ui/qr-code` | `native` | `value`、`size`、`color`、`backgroundColor`、`padding`、`errorCorrectionLevel`、`iconSrc`、`iconSize` |
| `NStatistic` | `fuckmp-ui/statistic` | `native` | `label`、`value`、`prefix`、`suffix`、`tabularNums` |
| `NTable` | `fuckmp-ui/table` | `native` | `headers`、`rows`、`bordered`、`striped`、`singleLine`、`singleColumn`、`size` |
| `NTag` | `fuckmp-ui/tag` | `native` | `v-model:checked`、`type`、`size`、`round`、`bordered`、`checkable`、`closable` |
| `NThing` | `fuckmp-ui/thing` | `native` | `title`、`titleExtra`、`description`、`content`、`footer`、`contentIndented` + 7 标准插槽 |
| `NTime` | `fuckmp-ui/time` | `native` | `time`、`to`、`type`（`'datetime' \| 'date' \| 'relative'`）、`format`、`unix`、`utcOffset` |
| `NTimeline` | `fuckmp-ui/timeline` | `native` | `horizontal`、`size`、`iconSize` |
| `NTimelineItem` | `fuckmp-ui/timeline-item` | `native` | `type`、`title`、`content`、`time`、`lineType`、`color`、`last` |
| `NTree` | `fuckmp-ui/tree` | `native` | `v-model:expanded-keys`、`v-model:selected-keys`、`v-model:checked-keys`、`data`、`checkable`、`pattern` |
| `NVirtualList` | `fuckmp-ui/virtual-list` | `native` | `items`、`itemSize`、`height`、`overscan`、`@item-click`、`@scroll` |

## 反馈与浮层组件（18）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NActionSheet` | `fuckmp-ui/action-sheet` | `native` | `v-model:show`、`title`、`description`、`options`、`cancelText`、`@select` |
| `NAlert` | `fuckmp-ui/alert` | `native` | `title`、`type`、`closable`、`bordered`、`showIcon`、`@close` |
| `NDialog` | `fuckmp-ui/dialog` + `/composable` | `native` | `v-model:show`、`type`、`title`、`content`、`positiveText`、`negativeText`、`loading`、`inline`；配 `useDialog()` |
| `NDrawer` | `fuckmp-ui/drawer` | `native` | `v-model:show`、`placement`、`title`、`width`、`defaultWidth`、`height`、`defaultHeight`、`showMask` |
| `NDrawerContent` | `fuckmp-ui/drawer-content` | `native` | `title`、`closable`、`bordered`、`nativeScrollbar`、`#header`、`#footer` |
| `NLoadingBar` | `fuckmp-ui/loading-bar` + `/composable` | `native` | `active`、`status`、`progress`、`height`、`inline`；配 `useLoadingBar()` |
| `NMessage` | `fuckmp-ui/message` + `/composable` | `native` | `v-model:show`、`type`、`content`、`closable`；配 `useMessage()` |
| `NModal` | `fuckmp-ui/modal` + `/composable` | `native` | `v-model:show`、`preset`、`type`、`title`、`content`、`positiveText`、`negativeText`、`loading`；配 `useModal()` |
| `NNotification` | `fuckmp-ui/notification` + `/composable` | `native` | `v-model:show`、`type`、`title`、`description`、`content`、`meta`、`inline`；配 `useNotification()` |
| `NPopconfirm` | `fuckmp-ui/popconfirm` | `native` | `v-model:show`、`content`、`placement`、`positiveText`、`negativeText`、`type`、`@positive-click` |
| `NPopover` | `fuckmp-ui/popover` | `native` | `v-model:show`、`title`、`content`、`placement`、`theme`、`trigger`、`showArrow` |
| `NPopselect` | `fuckmp-ui/popselect` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`placement`、`scrollable`、`@change` |
| `NProgress` | `fuckmp-ui/progress` | `native` | `type`（`'line' \| 'circle' \| 'dashboard'`）、`percentage`、`status`、`processing`、`strokeWidth`、`gapDegree` |
| `NResult` | `fuckmp-ui/result` | `native` | `status`、`title`、`description`、`size` |
| `NSkeleton` | `fuckmp-ui/skeleton` | `native` | `text`、`repeat`、`animated`、`round`、`circle`、`width`、`height` |
| `NSpin` | `fuckmp-ui/spin` | `native` | `show`、`size`、`description` |
| `NTooltip` | `fuckmp-ui/tooltip` | `native` | `v-model:show`、`content`、`placement`、`trigger`、`showArrow`、`maxWidth`、`duration` |
| `NWatermark` | `fuckmp-ui/watermark` | `native` | `content`、`fontSize`、`fontColor`、`rotate`、`rows`、`cols`、`xGap`、`yGap` |

## 上游非可移植 Web 组件替代对照（8 项）

| Web Naive UI 组件 / API | 小程序端等价方案 |
| --- | --- |
| `createDiscreteApi` | 页面内解构使用 `useMessage()`、`useDialog()`、`useNotification()`、`useLoadingBar()`、`useModal()` |
| `NElement` / `NGlobalStyle` | 使用 `NConfigProvider` 下发 `--fmp-ui-*` CSS 变量，全局基础字色写于 `app.wxss` |
| `NEquation`（KaTeX） | 构建期或服务端渲染公式为 SVG Data URI 后传给 `fuckmp-ui/image` |
| `NRow` / `NCol`（旧栅格） | `fuckmp-ui/grid` + `fuckmp-ui/gi`（零实例编译期内联 24 列栅格） |
| `NLegacyTransfer` | `fuckmp-ui/transfer`（移动端自适应分段穿梭面板） |
| `NLog` | `fuckmp-ui/code` + `fuckmp-ui/virtual-list` |
| `NSplit` | `fuckmp-ui/tabs`、`fuckmp-ui/drawer` 或 `fuckmp-ui/layout-sider` |
