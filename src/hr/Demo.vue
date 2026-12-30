<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">Hr 水平分隔线</text>
    <view class="demo-card">
      <text class="demo-section-title">实线与虚线段落分隔</text>
      <text class="demo-copy">上方章节正文内容</text>
      <NHr data-demo-source />
      <text class="demo-copy">中间章节正文内容</text>
      <NHr dashed />
      <text class="demo-copy">下方章节正文内容</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NHr from 'fuckmp-ui/hr'
</script>
