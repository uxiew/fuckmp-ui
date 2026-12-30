<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 多层级富文本通知卡片</text>
    <text class="demo-heading">Notification 通知</text>
    <view class="demo-card">
      <text class="demo-section-title">useNotification 组合式推送与内联预览</text>
      <NSpace>
        <NButton size="small" type="primary" @click="pushSuccess">推送成功通知</NButton>
        <NButton size="small" type="info" @click="pushInfo">系统提醒</NButton>
      </NSpace>
      <view style="height: 12px;" />
      <NNotification
        inline
        type="success"
        title="构建产物已归档"
        description="Skyline + WebView 双引擎"
        content="全部可移植 Naive UI 组件编译产物已就绪。"
        meta="2026-12-29"
        data-demo-source
      />
    </view>
    <NNotification
      v-model:show="notificationShow"
      :type="notificationType"
      :title="notificationTitle"
      :description="notificationDescription"
      :content="notificationContent"
      :meta="notificationMeta"
    />
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NNotification from 'fuckmp-ui/notification'
import { useNotification } from 'fuckmp-ui/notification/composable'
import NSpace from 'fuckmp-ui/space'

const {
  notificationShow,
  notificationType,
  notificationTitle,
  notificationDescription,
  notificationContent,
  notificationMeta,
  success,
  info
} = useNotification(3000)

function pushSuccess() {
  success({
    title: '同步完成',
    description: '云端增量配置',
    content: '新增组件与静态组合式函数已就绪。',
    meta: '刚刚'
  })
}

function pushInfo() {
  info({
    title: '体验提示',
    content: '长列表建议使用 NVirtualList 维持 60fps 帧率。',
    meta: '性能顾问'
  })
}
</script>
