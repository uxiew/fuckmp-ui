<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · useDialog 语义确认框</text>
    <text class="demo-heading">Dialog 对话框</text>
    <view class="demo-card">
      <text class="demo-section-title">useDialog 唤醒与 inline 内联预览</text>
      <NSpace>
        <NButton size="small" type="warning" @click="triggerWarning">警告确认</NButton>
        <NButton size="small" type="primary" @click="triggerSuccess">成功提示</NButton>
      </NSpace>
      <view style="height: 12px;" />
      <NDialog
        inline
        bordered
        type="info"
        title="权限说明"
        content="录音与蓝牙权限仅在用户主动触发时按需申请。"
        positive-text="知悉"
        data-demo-source
      />
    </view>
    <NDialog
      v-model:show="dialogShow"
      :type="dialogType"
      :title="dialogTitle"
      :content="dialogContent"
      :positive-text="dialogPositiveText"
      :negative-text="dialogNegativeText"
      :loading="dialogLoading"
    />
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NDialog from 'fuckmp-ui/dialog'
import { useDialog } from 'fuckmp-ui/dialog/composable'
import NSpace from 'fuckmp-ui/space'

const {
  dialogShow,
  dialogType,
  dialogTitle,
  dialogContent,
  dialogPositiveText,
  dialogNegativeText,
  dialogLoading,
  warning,
  success
} = useDialog()

function triggerWarning() {
  warning({
    title: '覆盖线上配置',
    content: '确认使用最新灰度参数覆盖当前环境吗？',
    positiveText: '立即覆盖',
    negativeText: '再看看'
  })
}

function triggerSuccess() {
  success({
    title: '发布就绪',
    content: '全部原生组件产物静态校验已通过。',
    positiveText: '好的'
  })
}
</script>
