<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 单隐藏输入框零键盘弹跳</text>
    <text class="demo-heading">InputOtp 验证码输入</text>
    <view class="demo-card">
      <text class="demo-section-title">6 位验证码与 4 位掩码 PIN</text>
      <NInputOtp v-model:value="code" block @finish="onFinish" data-demo-source />
      <view style="height: 12px;" />
      <NInputOtp v-model:value="pin" :length="4" mask size="large" />
      <text class="demo-section-title" style="margin-top: 10px;">状态：{{ doneNote }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NInputOtp from 'fuckmp-ui/input-otp'

const code = ref('28')
const pin = ref('1357')
const doneNote = ref('等待填满 6 位')

function onFinish(finalCode: string) {
  doneNote.value = `已完成 ${finalCode}`
}
</script>
