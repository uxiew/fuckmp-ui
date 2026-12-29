<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">TimePicker 时间选择</text>
    <view class="demo-card">
      <text class="demo-section-title">时分、时分秒与步长配置</text>
      <NSpace :vertical="true" :size="10">
        <NTimePicker v-model:value="windowStart" :minute-step="15" clearable placeholder="选择巡检窗口" data-demo-source />
        <NTimePicker v-model:value="exactTime" show-seconds clearable placeholder="选择精确触发时间" />
        <NTimePicker v-model:value="lockedTime" disabled />
      </NSpace>
      <text class="demo-result">窗口：{{ windowStart || '未选' }} · 精确：{{ exactTime || '未选' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NSpace from 'fuckmp-ui/space'
import NTimePicker from 'fuckmp-ui/time-picker'

const windowStart = ref<string | null>('09:30')
const exactTime = ref<string | null>('14:15:30')
const lockedTime = ref<string | null>('08:00')
</script>
