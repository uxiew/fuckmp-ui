<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航</text>
    <text class="demo-heading">Steps 步骤条</text>
    <view class="demo-card">
      <text class="demo-section-title">横向与纵向步骤流转</text>
      <NSpace :vertical="true" :size="14">
        <NSteps v-model:current="activeStep" :status="stepStatus" data-demo-source>
          <NStep :index="1" title="编译 SFC" description="语法解析" clickable />
          <NStep :index="2" title="静态校验" description="类型门禁" clickable />
          <NStep :index="3" title="双引擎验收" description="真机渲染" clickable last />
        </NSteps>
        <NSpace :size="8">
          <NButton size="small" type="primary" @click="nextStep">下一步</NButton>
          <NButton size="small" @click="toggleError">切换异常态</NButton>
        </NSpace>
        <NSteps :current="2" vertical size="small">
          <NStep :index="1" title="仓库初始化" description="0.1.0-beta.1 基线就绪" />
          <NStep :index="2" title="组件协同开发" description="正在反向增强编译器" />
          <NStep :index="3" title="发布预览版" description="等待全波次收口" last />
        </NSteps>
      </NSpace>
      <text class="demo-result">当前步骤：第 {{ activeStep }} 步 · 状态：{{ stepStatus }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NSpace from 'fuckmp-ui/space'
import NStep from 'fuckmp-ui/step'
import NSteps from 'fuckmp-ui/steps'
import type { StepsStatus } from 'fuckmp-ui/steps/types'

const activeStep = ref(2)
const stepStatus = ref<StepsStatus>('process')

function nextStep() {
  activeStep.value = activeStep.value >= 3 ? 1 : activeStep.value + 1
  stepStatus.value = 'process'
}

function toggleError() {
  stepStatus.value = stepStatus.value === 'error' ? 'process' : 'error'
}
</script>
