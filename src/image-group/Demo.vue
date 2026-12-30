<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 多图网格与原生左右滑屏预览</text>
    <text class="demo-heading">ImageGroup 图片组</text>
    <view class="demo-card">
      <text class="demo-section-title">点击任意缩略图联动多图相册预览</text>
      <NImageGroup :items="photos" :columns="3" data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NImageGroup from 'fuckmp-ui/image-group'
import type { ImageGroupItem } from 'fuckmp-ui/image-group/types'

const svg1 = 'data:image/svg+xml;utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="160" height="120"%3E%3Crect width="160" height="120" fill="%2318a058"/%3E%3C/svg%3E'
const svg2 = 'data:image/svg+xml;utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="160" height="120"%3E%3Crect width="160" height="120" fill="%232080f0"/%3E%3C/svg%3E'
const svg3 = 'data:image/svg+xml;utf8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="160" height="120"%3E%3Crect width="160" height="120" fill="%23f0a020"/%3E%3C/svg%3E'

const photos: ImageGroupItem[] = [
  { key: 'a', src: svg1, caption: 'Skyline 卡片' },
  { key: 'b', src: svg2, caption: 'WXS 动画' },
  { key: 'c', src: svg3, caption: '构建快照' }
]
</script>
