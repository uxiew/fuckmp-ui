<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 编译期内联</text>
    <text class="demo-heading">InputGroupLabel 输入框组标签</text>
    <view class="demo-card">
      <text class="demo-section-title">三种尺寸高度对齐</text>
      <view style="display: flex; flex-direction: row; align-items: center; gap: 8px;">
        <NInputGroupLabel size="small">Small</NInputGroupLabel>
        <NInputGroupLabel size="medium" data-demo-source>+86</NInputGroupLabel>
        <NInputGroupLabel size="large">Large</NInputGroupLabel>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NInputGroupLabel from 'fuckmp-ui/input-group-label'
</script>
