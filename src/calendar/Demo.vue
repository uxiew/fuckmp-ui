<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 交互式月历网格</text>
    <text class="demo-heading">Calendar 日历</text>
    <view class="demo-card">
      <text class="demo-section-title">月份翻页、今日定位与日期区间限制</text>
      <NCalendar
        v-model:value="pickedDate"
        min-date="2026-01-01"
        max-date="2027-12-31"
        data-demo-source
      />
      <text class="demo-copy" style="margin-top: 8px;">当前选中日期：{{ pickedDate }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCalendar from 'fuckmp-ui/calendar'

const pickedDate = ref('2026-12-29')
</script>
