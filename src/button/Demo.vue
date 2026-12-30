<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · Naive UI 全层级按钮体系</text>
    <text class="demo-heading">Button 按钮</text>
    <view class="demo-card">
      <text class="demo-section-title">基础类型（Basic）</text>
      <NSpace :size="8">
        <NButton>Default</NButton>
        <NButton type="tertiary">Tertiary</NButton>
        <NButton type="primary">Primary</NButton>
        <NButton type="info">Info</NButton>
        <NButton type="success">Success</NButton>
        <NButton type="warning">Warning</NButton>
        <NButton type="error">Error</NButton>
      </NSpace>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">次要 / 四级 / 虚线 / 幽灵（Secondary · Quaternary · Dashed · Ghost）</text>
      <NSpace :size="8">
        <NButton strong secondary type="primary">Secondary</NButton>
        <NButton strong secondary type="info">Info</NButton>
        <NButton strong secondary type="warning">Warning</NButton>
        <NButton strong secondary type="error">Error</NButton>
      </NSpace>
      <NSpace :size="8" style="margin-top: 10px">
        <NButton quaternary type="primary">Quaternary</NButton>
        <NButton dashed type="primary">Dashed</NButton>
        <NButton text type="primary">Text</NButton>
      </NSpace>
      <view class="demo-dark-swatch" style="margin-top: 10px">
        <NSpace :size="8">
          <NButton ghost type="primary">Ghost Primary</NButton>
          <NButton ghost type="info">Ghost Info</NButton>
          <NButton ghost type="warning">Ghost Warning</NButton>
        </NSpace>
      </view>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">尺寸、圆角、圆形与按钮组（Size · Shape · ButtonGroup）</text>
      <NSpace :size="8" align="center">
        <NButton size="tiny">Tiny</NButton>
        <NButton size="small">Small</NButton>
        <NButton size="medium">Medium</NButton>
        <NButton size="large">Large</NButton>
      </NSpace>
      <NSpace :size="8" align="center" style="margin-top: 10px">
        <NButton type="primary" round @click="onClick" data-demo-source>
          <template #icon><text>＋</text></template>添加
        </NButton>
        <NButton type="primary" circle>
          <template #icon><text>✓</text></template>
        </NButton>
        <NButton loading>加载中</NButton>
        <NButton color="#7c3aed">自定义品牌色</NButton>
      </NSpace>
      <view style="margin-top: 10px">
        <NButtonGroup size="small">
          <NButton type="primary">今日</NButton>
          <NButton>本周</NButton>
          <NButton>本月</NButton>
        </NButtonGroup>
      </view>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">移动端触控交互（Loading · Block CTA · Disabled）</text>
      <NSpace :size="10" :vertical="true">
        <NButton type="primary" block>块级按钮</NButton>
        <NButton type="primary" size="large" block :loading="submitting" @click="triggerLoading">
          {{ submitting ? '提交中...' : '全宽主操作按钮（44px 触控区）' }}
        </NButton>
        <NButton size="small" disabled block>禁用状态按钮</NButton>
      </NSpace>
      <text class="demo-result">点击次数：{{ clicks }} · 状态：{{ submitting ? '加载中' : '就绪' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NButtonGroup from 'fuckmp-ui/button-group'
import NSpace from 'fuckmp-ui/space'

const clicks = ref(0)
const submitting = ref(false)

function onClick() {
  clicks.value += 1
}

function triggerLoading() {
  if (submitting.value) return
  submitting.value = true
  clicks.value += 1
  setTimeout(() => {
    submitting.value = false
  }, 900)
}
</script>
