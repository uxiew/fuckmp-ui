<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航</text>
    <text class="demo-heading">NavBar 导航栏</text>
    <view class="demo-card">
      <text class="demo-section-title">基础返回与胶囊安全区避让</text>
      <NNavBar title="订单详情" back-text="返回" :safe-area-inset-top="false" @back="onBack" data-demo-source />
      <text class="demo-result">返回触发次数：{{ backCount }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">无返回箭头与左右插槽</text>
      <NNavBar title="Skyline 自定义顶栏" :show-back="false" :safe-area-inset-top="false" :capsule-padding="false">
        <template #left><NTag size="small" type="success">Skyline</NTag></template>
        <template #right><text style="font-size: 13px; color: #18a058">筛选</text></template>
      </NNavBar>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NNavBar from 'fuckmp-ui/nav-bar'
import NTag from 'fuckmp-ui/tag'

const backCount = ref(0)
function onBack() {
  backCount.value++
}
</script>
