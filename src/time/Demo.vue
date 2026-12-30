<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 零 date-fns 体积日期与相对时间</text>
    <text class="demo-heading">Time 时间</text>
    <view class="demo-card">
      <text class="demo-section-title">标准日期时间与相对时差</text>
      <NSpace vertical size="small">
        <NTime :time="1798593045000" data-demo-source />
        <NTime :time="1798589445000" :to="1798593045000" type="relative" />
        <NTime :time="1798593045" unix type="date" />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NSpace from 'fuckmp-ui/space'
import NTime from 'fuckmp-ui/time'
</script>
