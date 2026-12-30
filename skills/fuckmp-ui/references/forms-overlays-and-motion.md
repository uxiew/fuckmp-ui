# 表单、弹层与动效配方（FuckMP UI）

## 目录

- [表单校验标准配方（NForm + useTemplateRef）](#表单校验标准配方nform--usetemplateref)
- [五大命令式静态反馈（useMessage / useDialog / useNotification / useLoadingBar / useModal）](#五大命令式静态反馈usemessage--usedialog--usenotification--useloadingbar--usemodal)
- [千行虚拟列表、矢量二维码与零弹跳验证码](#千行虚拟列表矢量二维码与零弹跳验证码)
- [零实例栅格与主题定制（NConfigProvider + NGrid + NGi）](#零实例栅格与主题定制nconfigprovider--ngrid--ngi)
- [树形、表格与月历组合配方](#树形表格与月历组合配方)
- [Naive UI 同款小程序动效设计准则](#naive-ui-同款小程序动效设计准则)

## 表单校验标准配方（NForm + useTemplateRef）

`NForm`、`NFormItem` 与内部表单控件（`NInput`、`NInputNumber`、`NSelect`、`NCascader`、`NDatePicker`、`NTimePicker`、`NSlider`、`NRate`）通过三层微信原生 `relations` 自动级联 `size`、`disabled` 与校验红框状态：

```vue
<template>
  <NForm ref="formRef" :model="form" :rules="rules" label-placement="top">
    <NFormItem label="手机号" path="phone">
      <NInput v-model:value="form.phone" placeholder="请输入 11 位手机号" clearable />
    </NFormItem>
    <NFormItem label="城市" path="city">
      <NSelect v-model:value="form.city" :options="cityOptions" placeholder="请选择城市" />
    </NFormItem>
    <NButton type="primary" block @click="submit">提交预约</NButton>
  </NForm>
</template>

<script setup lang="ts">
import { reactive, useTemplateRef } from 'vue'
import NButton from 'fuckmp-ui/button'
import NForm from 'fuckmp-ui/form'
import type { FormInst, FormRules } from 'fuckmp-ui/form/types'
import NFormItem from 'fuckmp-ui/form-item'
import NInput from 'fuckmp-ui/input'
import NSelect from 'fuckmp-ui/select'

const formRef = useTemplateRef<FormInst>('formRef')
const form = reactive({ phone: '', city: '' })

const cityOptions = [
  { label: '上海', value: 'sh' },
  { label: '杭州', value: 'hz' }
]

const rules: FormRules = {
  phone: { required: true, message: '请填写手机号' },
  city: { required: true, message: '请选择城市' }
}

async function submit() {
  const result = await formRef.value?.validate()
  if (!result?.valid) return
  // 校验通过后发起业务请求
}
</script>
```

## 五大命令式静态反馈（useMessage / useDialog / useNotification / useLoadingBar / useModal）

小程序无全局 `document.body` 动态挂载，通过在页面模板放置受控反馈宿主并解构绑定编译期静态展开的组合式函数，获得与 Naive UI 一致的零运行时实例开销调用体验：

```vue
<template>
  <view class="page">
    <NLoadingBar :active="loadingBarActive" :status="loadingBarStatus" :progress="loadingBarProgress" />
    <NMessage v-model:show="messageShow" :type="messageType" :content="messageContent" closable />
    <NNotification
      v-model:show="notificationShow"
      :type="notificationType"
      :title="notificationTitle"
      :content="notificationContent"
    />
    <NDialog
      v-model:show="dialogShow"
      :type="dialogType"
      :title="dialogTitle"
      :content="dialogContent"
      :positive-text="dialogPositiveText"
      :negative-text="dialogNegativeText"
      @positive-click="confirmPublish"
    />
    <NButton type="primary" @click="askPublish">发布版本</NButton>
  </view>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NDialog from 'fuckmp-ui/dialog'
import { useDialog } from 'fuckmp-ui/dialog/composable'
import NLoadingBar from 'fuckmp-ui/loading-bar'
import { useLoadingBar } from 'fuckmp-ui/loading-bar/composable'
import NMessage from 'fuckmp-ui/message'
import { useMessage } from 'fuckmp-ui/message/composable'
import NNotification from 'fuckmp-ui/notification'
import { useNotification } from 'fuckmp-ui/notification/composable'

const { loadingBarActive, loadingBarStatus, loadingBarProgress, start, finish } = useLoadingBar()
const { messageShow, messageType, messageContent, success } = useMessage(2200)
const { notificationShow, notificationType, notificationTitle, notificationContent, info } = useNotification(3000)
const { dialogShow, dialogType, dialogTitle, dialogContent, dialogPositiveText, dialogNegativeText, warning } =
  useDialog()

function askPublish() {
  warning({ title: '确认发布', content: '即将推送至体验版通道', positiveText: '发布', negativeText: '取消' })
}

function confirmPublish() {
  start()
  setTimeout(() => {
    finish()
    success('发布成功')
    info({ title: '版本归档', content: '构建快照已同步至云端仓库' })
  }, 400)
}
</script>
```

## 千行虚拟列表、矢量二维码与零弹跳验证码

- **`NVirtualList`**：超过 200 条数据的列表请使用 `<NVirtualList :items="rows" :item-size="48" :height="320" />`，内部按跨行阈值节流 `setData`，无论几千行仅渲染可视区十余个节点。
- **`NQrCode`**：`<NQrCode value="fuckmp-ui:v0.1.0-beta.1" error-correction-level="H" :icon-src="logo" />` 纯 TS 输出单 `<image>` 矢量 SVG Data URI，避免 `<canvas>` 穿透与异步初始化白屏。
- **`NInputOtp`**：`<NInputOtp v-model:value="code" :length="6" block @finish="verifyCode" />` 采用单透明 `<input>` 覆盖多格视觉单元，真机输入不反复收放软键盘且支持剪贴板粘贴。

## 零实例栅格与主题定制（NConfigProvider + NGrid + NGi）

```vue
<template>
  <NConfigProvider :theme="isDark ? 'dark' : 'light'" primary-color="#18a058">
    <NGrid :cols="24" :x-gap="12" :y-gap="12">
      <NGi :span="12" :x-gap="12">
        <NCard title="今日订单">
          <NStatistic label="成交笔数" suffix="单">
            <NNumberAnimation :from="0" :to="1280" show-separator />
          </NStatistic>
        </NCard>
      </NGi>
      <NGi :span="12" :x-gap="12">
        <NCard title="履约准时率">
          <NStatistic label="SLA" value="99.6" suffix="%" />
        </NCard>
      </NGi>
    </NGrid>
  </NConfigProvider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCard from 'fuckmp-ui/card'
import NConfigProvider from 'fuckmp-ui/config-provider'
import NGi from 'fuckmp-ui/gi'
import NGrid from 'fuckmp-ui/grid'
import NNumberAnimation from 'fuckmp-ui/number-animation'
import NStatistic from 'fuckmp-ui/statistic'

const isDark = ref(false)
</script>
```

## 树形、表格与月历组合配方

- **`NDataTable`**：注意 `@row-click` 事件载荷是单对象 `{ row, rowIndex }`（遵循微信自定义事件单 `detail` 契约）。
- **`NTree` / `NTreeSelect` / `NMenu`**：均采用单层拍平渲染（内置防环与节点预算守卫），切勿在外层自行做递归组件包装。
- **`NCalendar`**：`v-model:value`、`minDate`、`maxDate` 均使用无时区偏移的 `'YYYY-MM-DD'` 字符串格式。

## Naive UI 同款小程序动效设计准则

在扩展自定义 UI 组件时，沿用 `fuckmp-ui` 的统一缓动令牌与五类原生动效机制：

1. **统一贝塞尔令牌**：`var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1))`。
2. **零 `setData` 视图线程波纹**：使用 `hover-class` + `:hover-stay-time="180"` + 伪元素边框扩散动画（见 `NButton`）。
3. **常驻指示器缩放**：勾选框、单选圆点、徽标与悬浮回顶球保持节点常驻，用 `transform: scale(...)` + `opacity` 过渡替代 `v-if` 销毁重建。
4. **实测几何滑动**：Tab 下划线与手风琴面板（`NCollapseItem`、`NCollapseTransition`）高度通过 `useTemplateRef` 测量真实尺寸，驱动 GPU `translate3d` 或 `max-height`。
5. **两阶段 `closing` 离场**：可关闭提示（`NAlert`、`NCard`、`NMessage`、`NNotification`、`NPopover`、`NTooltip`、`NPopconfirm`、`NPopselect`、`NDropdown`）先设 `closing = true` 播放退场 `@keyframes`，再卸载节点，并在 `onUnmounted` 递增单调序号（`leaveSeq`）失效未完成回调。
