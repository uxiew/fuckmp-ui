<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · Skyline 安全降级</text>
    <text class="demo-heading">GradientText 渐变文字</text>
    <view class="demo-card">
      <text class="demo-section-title">语义渐变与自定义角度色值</text>
      <NSpace :size="10" :vertical="true" data-demo-source>
        <NGradientText type="primary" :size="20" text="Naive UI 原生级小程序性能" />
        <NGradientText type="info" :size="18" text="WebView 线性渐变 · Skyline 安全降级主色" />
        <NGradientText :deg="135" from="#7c3aed" to="#ec4899" :size="18" text="自定义 135° 双色渐变标题" />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NGradientText from 'fuckmp-ui/gradient-text'
import NSpace from 'fuckmp-ui/space'
</script>
