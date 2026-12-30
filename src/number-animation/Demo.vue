<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 五次缓出数字滚动</text>
    <text class="demo-heading">NumberAnimation 数值动画</text>
    <view class="demo-card">
      <text class="demo-section-title">千分位与小数精度滚动</text>
      <NStatistic label="实时累计请求量" suffix="次">
        <NNumberAnimation
          :from="0"
          :to="targetCount"
          :duration="900"
          show-separator
          data-demo-source
        />
      </NStatistic>
      <view style="margin-top: 12px;">
        <NButton size="small" type="primary" @click="targetCount += 2580">增加 +2,580</NButton>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NNumberAnimation from 'fuckmp-ui/number-animation'
import NStatistic from 'fuckmp-ui/statistic'

const targetCount = ref(12840)
</script>
