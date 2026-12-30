<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 深色高对比度提示气泡</text>
    <text class="demo-heading">Tooltip 文字提示</text>
    <view class="demo-card" style="padding-top: 48px; padding-bottom: 36px;">
      <text class="demo-section-title">点击弹出与延时自动收起</text>
      <NSpace size="large" align="center">
        <NTooltip content="顶部说明气泡，点击外部收起" placement="top" data-demo-source>
          <template #trigger>
            <NButton size="small">上方提示</NButton>
          </template>
        </NTooltip>
        <NTooltip content="2 秒后自动隐藏" placement="bottom" :duration="2000">
          <template #trigger>
            <NButton size="small" type="primary">自动收起</NButton>
          </template>
        </NTooltip>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NSpace from 'fuckmp-ui/space'
import NTooltip from 'fuckmp-ui/tooltip'
</script>
