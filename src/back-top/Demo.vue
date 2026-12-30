<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 悬浮返回顶部</text>
    <text class="demo-heading">BackTop 回到顶部</text>
    <view class="demo-card">
      <text class="demo-section-title">模拟页面滚动高度与回顶动画</text>
      <NSpace size="small">
        <NButton size="small" type="primary" @click="mockScroll = 260">滚动至 260px（显示悬浮球）</NButton>
        <NButton size="small" @click="mockScroll = 40">回到 40px（自动收起）</NButton>
      </NSpace>
      <text class="demo-copy" style="margin-top: 8px;">当前滚动距离：{{ mockScroll }}px</text>
      <NBackTop
        :scroll-top="mockScroll"
        :visibility-height="180"
        :right="24"
        :bottom="36"
        @click="mockScroll = 0"
        data-demo-source
      />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NBackTop from 'fuckmp-ui/back-top'
import NButton from 'fuckmp-ui/button'
import NSpace from 'fuckmp-ui/space'

const mockScroll = ref(260)
</script>
