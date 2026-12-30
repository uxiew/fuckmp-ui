<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 原生 Swiper + Naive 指示条</text>
    <text class="demo-heading">Carousel 轮播</text>
    <view class="demo-card">
      <text class="demo-section-title">线性胶囊指示器与左右切换箭头</text>
      <NCarousel
        v-model:current-index="activeSlide"
        :slides="banners"
        dot-type="line"
        show-arrow
        height="168px"
        data-demo-source
      />
      <text class="demo-copy" style="margin-top: 8px;">当前页索引：{{ activeSlide }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCarousel from 'fuckmp-ui/carousel'
import type { CarouselSlide } from 'fuckmp-ui/carousel/types'

const activeSlide = ref(0)
const banners: CarouselSlide[] = [
  { key: 'native', title: '零虚拟 DOM 编译', description: '直接降级为原生 Swiper 硬件加速容器', background: '#18a058' },
  { key: 'skyline', title: 'WebView + Skyline 双引擎', description: '严格保证 swiper > swiper-item 直接父子结构', background: '#2080f0' },
  { key: 'motion', title: 'Naive UI 指示器动效', description: '16px -> 24px 胶囊指示条平滑伸缩过渡', background: '#7c3aed' }
]
</script>
