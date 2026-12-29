<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航</text>
    <text class="demo-heading">Step 步骤项</text>
    <view class="demo-card">
      <text class="demo-section-title">单步状态覆盖与禁用拦截</text>
      <NSteps :current="2">
        <NStep :index="1" title="代码检查" description="已完成" />
        <NStep :index="2" title="类型构建" description="单步自定义警告" status="error" data-demo-source />
        <NStep :index="3" title="产物发布" description="锁定等待" disabled last />
      </NSteps>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NStep from 'fuckmp-ui/step'
import NSteps from 'fuckmp-ui/steps'
</script>
