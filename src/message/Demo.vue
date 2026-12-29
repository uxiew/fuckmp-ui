<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈</text>
    <text class="demo-heading">Message 全局提示</text>
    <view class="demo-card">
      <text class="demo-section-title">受控宿主与静态展开 useMessage()</text>
      <NMessage v-model:show="messageShow" :type="messageType" :content="messageContent" closable data-demo-source />
      <NSpace :size="8">
        <NButton size="small" type="primary" @click="triggerSuccess">成功提示</NButton>
        <NButton size="small" @click="triggerWarning">警告提示</NButton>
        <NButton size="small" @click="triggerLoading">持续加载</NButton>
        <NButton size="small" @click="hideMessage">关闭</NButton>
      </NSpace>
      <text class="demo-result">状态：{{ messageShow ? messageType + ' · ' + messageContent : '已隐藏' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NMessage from 'fuckmp-ui/message'
import { useMessage } from 'fuckmp-ui/message/composable'
import NSpace from 'fuckmp-ui/space'

const { messageShow, messageType, messageContent, success, warning, loading, hideMessage } = useMessage(2400)

function triggerSuccess() {
  success('编译产物已通过双引擎校验')
}

function triggerWarning() {
  warning('检测到可选属性使用默认值')
}

function triggerLoading() {
  loading('正在同步 Skyline 视图节点...')
}
</script>
