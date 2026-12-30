<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">A 路由链接</text>
    <view class="demo-card">
      <text class="demo-section-title">主色路由跳转与下划线样式</text>
      <view style="display: flex; flex-direction: column; row-gap: 10px;">
        <NA href="/pages/button" data-demo-source>
          <text>前往 Button 按钮展示页 ›</text>
        </NA>
        <NA href="/pages/text" underline>
          <text>前往 Text 文本排版页（带下划线）›</text>
        </NA>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NA from 'fuckmp-ui/a'
</script>
