<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期内联</text>
    <text class="demo-heading">Layout 页面布局</text>
    <view class="demo-card">
      <text class="demo-section-title">主副分栏与上下骨架</text>
      <NLayout :has-sider="true" embedded data-demo-source>
        <view style="width: 84px; padding: 14px 10px; background: #e8f5ee;"><text>侧边栏</text></view>
        <view style="flex: 1; padding: 14px 12px;"><text>主内容工作区</text></view>
      </NLayout>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NLayout from 'fuckmp-ui/layout'
</script>
