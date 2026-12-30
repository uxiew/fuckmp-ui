<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 纯 CSS 双引擎线形与环形进度</text>
    <text class="demo-heading">Progress 进度条</text>
    <view class="demo-card">
      <text class="demo-section-title">线形进度（状态 · processing 流光 · 内嵌指示器）</text>
      <NSpace :vertical="true" :size="10">
        <NProgress :percentage="percentage" data-demo-source />
        <NProgress status="info" :percentage="percentage" processing />
        <NProgress status="success" :percentage="percentage" indicator-placement="inside" />
        <NProgress status="warning" :percentage="percentage" />
        <NProgress status="error" :percentage="percentage" :show-indicator="false" />
      </NSpace>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">环形（circle）与仪表盘（dashboard）· 零 Canvas 开销</text>
      <NSpace :size="20" align="center" justify="center">
        <NProgress type="circle" status="success" :percentage="percentage" />
        <NProgress type="dashboard" status="info" :percentage="percentage" :gap-degree="75" />
      </NSpace>
      <NSpace :size="8" justify="center" style="margin-top: 14px">
        <NButton size="small" @click="minus">-10%</NButton>
        <NButton size="small" type="primary" @click="add">+10%</NButton>
        <NButton size="small" secondary @click="reset">重置 60%</NButton>
      </NSpace>
      <text class="demo-result">当前进度：{{ percentage }}%</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NProgress from 'fuckmp-ui/progress'
import NSpace from 'fuckmp-ui/space'

const percentage = ref(60)

function add() {
  percentage.value = Math.min(100, percentage.value + 10)
}

function minus() {
  percentage.value = Math.max(0, percentage.value - 10)
}

function reset() {
  percentage.value = 60
}
</script>
