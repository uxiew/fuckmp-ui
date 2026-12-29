<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈</text>
    <text class="demo-heading">Skeleton 骨架屏</text>
    <view class="demo-card">
      <text class="demo-section-title">多行文本段落占位</text>
      <NSkeleton text :repeat="3" data-demo-source />
    </view>
    <view class="demo-card">
      <text class="demo-section-title">头像与圆角按钮骨架</text>
      <NSpace :size="12" align="center">
        <NSkeleton circle size="large" />
        <view style="flex: 1">
          <NSkeleton text width="60%" />
          <view style="margin-top: 8px"><NSkeleton height="28px" round /></view>
        </view>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NSkeleton from 'fuckmp-ui/skeleton'
import NSpace from 'fuckmp-ui/space'
</script>
