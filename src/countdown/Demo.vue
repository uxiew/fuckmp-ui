<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 墙钟校准零累积漂移</text>
    <text class="demo-heading">Countdown 倒计时</text>
    <view class="demo-card">
      <text class="demo-section-title">暂停恢复与亚秒级精度</text>
      <NSpace align="center">
        <NCountdown :duration="90000" :active="running" :precision="1" data-demo-source />
        <NButton size="tiny" @click="running = !running">{{ running ? '暂停' : '继续' }}</NButton>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NCountdown from 'fuckmp-ui/countdown'
import NSpace from 'fuckmp-ui/space'

const running = ref(true)
</script>
