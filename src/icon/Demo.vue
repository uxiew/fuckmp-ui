<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础</text>
    <text class="demo-heading">Icon 图标</text>
    <view class="demo-card">
      <text class="demo-section-title">内置几何符号、颜色层级与持续旋转</text>
      <NSpace :size="14" align="center" data-demo-source>
        <NIcon name="check" :size="22" color="#18a058" />
        <NIcon name="star" :size="22" color="#f0a020" />
        <NIcon name="info" :size="22" color="#2080f0" />
        <NIcon name="refresh" :size="22" color="#18a058" spin />
        <NIcon name="settings" :size="22" :depth="3" />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NIcon from 'fuckmp-ui/icon'
import NSpace from 'fuckmp-ui/space'
</script>
