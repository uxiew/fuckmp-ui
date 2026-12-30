<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 等宽数字看板</text>
    <text class="demo-heading">Statistic 统计数值</text>
    <view class="demo-card">
      <text class="demo-section-title">核心指标、前后缀与等宽排版</text>
      <NSpace size="large">
        <NStatistic label="今日成交总额" value="128,460" prefix="¥" data-demo-source />
        <NStatistic label="首屏编译耗时" value="18" suffix="ms" />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NSpace from 'fuckmp-ui/space'
import NStatistic from 'fuckmp-ui/statistic'
</script>
