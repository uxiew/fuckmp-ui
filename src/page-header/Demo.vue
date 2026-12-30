<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 业务详情头部聚合栏</text>
    <text class="demo-heading">PageHeader 页头</text>
    <view class="demo-card">
      <text class="demo-section-title">返回点击次数：{{ backClicks }}</text>
      <NPageHeader title="订单详情" subtitle="NO.20261229" bordered @back="onBack" data-demo-source>
        <template #extra>
          <NButton size="tiny" type="primary">导出</NButton>
        </template>
      </NPageHeader>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NPageHeader from 'fuckmp-ui/page-header'

const backClicks = ref(0)

function onBack() {
  backClicks.value = backClicks.value + 1
}
</script>
