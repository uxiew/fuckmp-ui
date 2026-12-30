# 62 组件速查与映射表（FuckMP UI）

## 目录

- [基础与布局组件（6）](#基础与布局组件6)
- [导航组件（8）](#导航组件8)
- [表单录入与校验组件（16）](#表单录入与校验组件16)
- [数据展示组件（21）](#数据展示组件21)
- [反馈与浮层组件（11）](#反馈与浮层组件11)
- [Web 端 Naive UI 专有组件映射表](#web-端-naive-ui-专有组件映射表)

## 基础与布局组件（6）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NButton` | `fuckmp-ui/button` | `native` | `type`、`size`、`secondary`、`quaternary`、`strong`、`ghost`、`dashed`、`text`、`round`、`circle`、`color`、`textColor`、`block`、`loading`、`disabled`、`@click` |
| `NConfigProvider` | `fuckmp-ui/config-provider` | `native` | `theme`（`'light' \| 'dark'`）、`size`、`disabled`、`primaryColor`、`infoColor`、`successColor`、`warningColor`、`errorColor`、`borderRadius` |
| `NSpace` | `fuckmp-ui/space` | `inline` | `size`（`'small' \| 'medium' \| 'large' \| number`）、`vertical`、`justify`、`align`、`wrap`、`reverse` |
| `NDivider` | `fuckmp-ui/divider` | `inline` | `dashed`、`vertical`、`titlePlacement`（`'left' \| 'center' \| 'right'`） |
| `NGrid` | `fuckmp-ui/grid` | `inline` | `cols`（默认 `24`）、`xGap`、`yGap`、`collapsed` |
| `NGi` | `fuckmp-ui/gi` | `inline` | `span`（默认 `1`）、`cols`（默认 `24`）、`offset`、`xGap`、`suffix` |

## 导航组件（8）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NNavBar` | `fuckmp-ui/nav-bar` | `native` | `title`、`backText`、`showBack`、`bordered`、`safeAreaInsetTop`、`capsulePadding`、`autoNavigateBack`、`@back` |
| `NTabs` | `fuckmp-ui/tabs` | `native` | `v-model:value`、`options`、`type`（`'line' \| 'bar' \| 'card' \| 'segment'`）、`size`、`justifyContent`、`animated` |
| `NSteps` | `fuckmp-ui/steps` | `native` | `v-model:current`、`status`、`vertical`、`size`、`@change` |
| `NStep` | `fuckmp-ui/step` | `native` | `index`、`title`、`description`、`status`、`clickable`、`disabled`、`last` |
| `NPagination` | `fuckmp-ui/pagination` | `native` | `v-model:page`、`pageCount`、`itemCount`、`pageSize`、`pageSlot`、`simple`、`size`、`disabled` |
| `NBreadcrumb` | `fuckmp-ui/breadcrumb` | `native` | `separator`（默认 `'/'`） |
| `NBreadcrumbItem` | `fuckmp-ui/breadcrumb-item` | `native` | `label`、`separator`、`href`、`clickable`、`disabled`、`last`、`@click` |
| `NBackTop` | `fuckmp-ui/back-top` | `native` | `v-model:show`、`scrollTop`、`visibilityHeight`（默认 `180`）、`right`、`bottom`、`duration`、`@click` |

## 表单录入与校验组件（16）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NForm` | `fuckmp-ui/form` | `native` | `model`、`rules`、`disabled`、`size`、`labelPlacement`、`labelWidth`；实例暴露 `validate()`、`restoreValidation()` |
| `NFormItem` | `fuckmp-ui/form-item` | `native` | `label`、`path`、`rule`、`required`、`feedback`、`validationStatus`、`showRequireMark` |
| `NInput` | `fuckmp-ui/input` | `native` | `v-model:value`、`type`（`'text' \| 'password' \| 'textarea'`）、`placeholder`、`clearable`、`maxlength`、`showCount`、`round`、`disabled` |
| `NInputNumber` | `fuckmp-ui/input-number` | `native` | `v-model:value`、`min`、`max`、`step`、`precision`、`showButton`、`buttonPlacement`（`'right' \| 'both'`） |
| `NSwitch` | `fuckmp-ui/switch` | `native` | `v-model:value`、`checkedValue`、`uncheckedValue`、`rubberBand`、`round`、`size`、`loading`、`disabled` |
| `NCheckbox` | `fuckmp-ui/checkbox` | `native` | `v-model:checked`、`value`、`label`、`indeterminate`、`checkedValue`、`uncheckedValue`、`disabled` |
| `NCheckboxGroup` | `fuckmp-ui/checkbox-group` | `native` | `v-model:value`、`min`、`max`、`disabled` |
| `NRadio` | `fuckmp-ui/radio` | `native` | `v-model:checked`、`value`、`label`、`size`、`disabled` |
| `NRadioGroup` | `fuckmp-ui/radio-group` | `native` | `v-model:value`、`disabled` |
| `NSelect` | `fuckmp-ui/select` | `native` | `v-model:value`、`v-model:show`、`options`、`multiple`、`clearable`、`placeholder`、`title` |
| `NCascader` | `fuckmp-ui/cascader` | `native` | `v-model:value`、`v-model:show`、`options`、`checkStrategy`（`'all' \| 'child'`）、`separator`、`clearable` |
| `NDatePicker` | `fuckmp-ui/date-picker` | `native` | `v-model:value`（`'YYYY-MM-DD'` 等）、`v-model:show`、`type`（`'date' \| 'year-month' \| 'year'`）、`minYear`、`maxYear` |
| `NTimePicker` | `fuckmp-ui/time-picker` | `native` | `v-model:value`（`'HH:mm'` 或 `'HH:mm:ss'`）、`v-model:show`、`showSeconds`、`hourStep`、`minuteStep` |
| `NRate` | `fuckmp-ui/rate` | `native` | `v-model:value`、`count`、`allowHalf`、`clearable`、`color`、`readonly`、`disabled` |
| `NSlider` | `fuckmp-ui/slider` | `native` | `v-model:value`、`min`、`max`、`step`、`showTooltip`、`disabled` |
| `NUpload` | `fuckmp-ui/upload` | `native` | `v-model:file-list`、`max`、`multiple`、`accept`（`'image' \| 'video' \| 'media'`）、`triggerText` |

## 数据展示组件（21）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NAvatar` | `fuckmp-ui/avatar` | `native` | `src`、`size`、`round`、`color` |
| `NBadge` | `fuckmp-ui/badge` | `native` | `value`、`max`、`dot`、`processing`、`show`、`showZero`、`type` |
| `NCalendar` | `fuckmp-ui/calendar` | `native` | `v-model:value`（`'YYYY-MM-DD'`）、`minDate`、`maxDate`、`readonly`、`showTodayButton`、`firstDayOfWeek`、`@change`、`@panel-change` |
| `NCard` | `fuckmp-ui/card` | `native` | `title`、`size`、`bordered`、`embedded`、`closable`、`@close` |
| `NCarousel` | `fuckmp-ui/carousel` | `native` | `v-model:current-index`、`slides`、`autoplay`、`interval`、`loop`、`direction`、`dotType`（`'dot' \| 'line'`）、`showArrow`、`height` |
| `NCollapse` | `fuckmp-ui/collapse` | `native` | `v-model:expanded-names`、`accordion`、`bordered`、`arrowPlacement`、`disabled` |
| `NCollapseItem` | `fuckmp-ui/collapse-item` | `native` | `name`、`title`、`arrowPlacement`、`disabled` |
| `NDataTable` | `fuckmp-ui/data-table` | `native` | `columns`、`data`、`rowKey`、`bordered`、`striped`、`singleLine`、`size`、`loading`、`maxHeight`、`@row-click` |
| `NDescriptions` | `fuckmp-ui/descriptions` | `native` | `title`、`column`（默认 `2`）、`bordered`、`labelPlacement`、`labelAlign`、`size`、`separator` |
| `NDescriptionsItem` | `fuckmp-ui/descriptions-item` | `native` | `label`、`value`、`span`、`cols`（默认 `2`） |
| `NEllipsis` | `fuckmp-ui/ellipsis` | `native` | `v-model:expanded`、`text`、`lineClamp`、`expandTrigger`（`'click' \| ''`） |
| `NEmpty` | `fuckmp-ui/empty` | `native` | `description`、`showDescription`、`showIcon`、`size` |
| `NImage` | `fuckmp-ui/image` | `native` | `src`、`fallbackSrc`、`previewSrc`、`previewDisabled`、`objectFit`、`width`、`height`、`round`、`radius`、`lazy` |
| `NList` | `fuckmp-ui/list` | `native` | `bordered`、`hoverable`、`clickable`、`showDivider` |
| `NListItem` | `fuckmp-ui/list-item` | `native` | `title`、`description`、`clickable`、`showArrow`、`disabled`、`@click` |
| `NNumberAnimation` | `fuckmp-ui/number-animation` | `native` | `from`、`to`、`duration`、`precision`、`showSeparator`、`active`；实例暴露 `play()` |
| `NStatistic` | `fuckmp-ui/statistic` | `native` | `label`、`value`、`prefix`、`suffix`、`tabularNums` |
| `NTag` | `fuckmp-ui/tag` | `native` | `v-model:checked`、`type`、`size`、`round`、`bordered`、`checkable`、`closable` |
| `NTimeline` | `fuckmp-ui/timeline` | `native` | `horizontal`、`size`、`iconSize` |
| `NTimelineItem` | `fuckmp-ui/timeline-item` | `native` | `type`、`title`、`content`、`time`、`lineType`、`color`、`last` |
| `NTree` | `fuckmp-ui/tree` | `native` | `v-model:expanded-keys`、`v-model:selected-keys`、`v-model:checked-keys`、`data`、`selectable`、`multiple`、`checkable`、`accordion`、`pattern` |

## 反馈与浮层组件（11）

| 组件 | 导入子路径 | 模式 | 双向绑定与关键 Props |
| --- | --- | --- | --- |
| `NActionSheet` | `fuckmp-ui/action-sheet` | `native` | `v-model:show`、`title`、`description`、`options`、`cancelText`、`@select` |
| `NAlert` | `fuckmp-ui/alert` | `native` | `title`、`type`、`closable`、`bordered`、`showIcon`、`@close` |
| `NDrawer` | `fuckmp-ui/drawer` | `native` | `v-model:show`、`placement`（`'right' \| 'left' \| 'top' \| 'bottom'`）、`title`、`width`、`height` |
| `NMessage` | `fuckmp-ui/message` + `/composable` | `native` | `v-model:show`、`type`、`content`、`closable`；配合 `useMessage()` 命令式触发 |
| `NModal` | `fuckmp-ui/modal` | `native` | `v-model:show`、`preset`（`'dialog' \| 'card'`）、`type`、`title`、`content`、`positiveText`、`negativeText`、`loading` |
| `NPopover` | `fuckmp-ui/popover` | `native` | `v-model:show`、`title`、`content`、`placement`、`theme`（`'light' \| 'dark'`）、`trigger`、`showArrow` |
| `NProgress` | `fuckmp-ui/progress` | `native` | `percentage`、`status`、`processing`、`indicatorPlacement`、`showIndicator` |
| `NResult` | `fuckmp-ui/result` | `native` | `status`（含 `'404' \| '403' \| '500'`）、`title`、`description`、`size` |
| `NSkeleton` | `fuckmp-ui/skeleton` | `native` | `text`、`repeat`、`animated`、`round`、`circle`、`width`、`height` |
| `NSpin` | `fuckmp-ui/spin` | `native` | `show`、`size`、`description` |
| `NWatermark` | `fuckmp-ui/watermark` | `native` | `content`、`fontSize`、`fontColor`、`rotate`、`rows`、`cols`、`xGap`、`yGap` |

## Web 端 Naive UI 专有组件映射表

| Web Naive UI 组件 | 小程序端推荐方案 |
| --- | --- |
| `NTooltip` | `fuckmp-ui/popover` 并传入 `theme="dark"` |
| `NDropdown` / `NPopselect` | `fuckmp-ui/action-sheet` 或 `fuckmp-ui/select` |
| `NPopconfirm` | `fuckmp-ui/modal`（`preset="dialog"`）或 `fuckmp-ui/popover` `#footer` |
| `NFlex` | `fuckmp-ui/space`（`fmp-mode="inline"` 零实例 Flex） |
| `NRow` / `NCol` | `fuckmp-ui/grid` + `fuckmp-ui/gi`（`fmp-mode="inline"` 24 列栅格） |
| `NLayout` / `NLayoutHeader` | 页面 `<scroll-view>` + `fuckmp-ui/nav-bar` |
| `NScrollbar` / `NVirtualList` | 微信原生 `<scroll-view>`（Skyline 下开启 `type="list"`） |
| `NMessageProvider` / `NDialogProvider` | 页面内放置一个 `<NMessage>` + `useMessage()`，或受控 `<NModal>` |
