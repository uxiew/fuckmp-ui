<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 渲染线程双轨无缝零 setData 滚动</text>
    <text class="demo-heading">Marquee 跑马灯</text>
    <view class="demo-card">
      <text class="demo-section-title">点击跑马灯切换暂停 / 继续</text>
      <NMarquee
        text="公告：FuckMP UI 已覆盖 Naive UI 全部可移植组件，在 Skyline 与 WebView 下全程保持 0 次每秒滚动 setData。"
        :speed="12"
        data-demo-source
      />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NMarquee from 'fuckmp-ui/marquee'
</script>
