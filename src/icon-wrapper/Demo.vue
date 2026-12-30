<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础</text>
    <text class="demo-heading">IconWrapper 图标底框</text>
    <view class="demo-card">
      <text class="demo-section-title">圆角与圆形色块底框</text>
      <NSpace :size="12" align="center" data-demo-source>
        <NIconWrapper :size="32" :border-radius="8" color="#18a058">
          <NIcon name="check" :size="18" color="#ffffff" />
        </NIconWrapper>
        <NIconWrapper :size="32" :border-radius="16" color="#2080f0">
          <NIcon name="info" :size="18" color="#ffffff" />
        </NIconWrapper>
        <NIconWrapper :size="32" :border-radius="10" color="#f0a020">
          <NIcon name="star" :size="18" color="#ffffff" />
        </NIconWrapper>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NIcon from 'fuckmp-ui/icon'
import NIconWrapper from 'fuckmp-ui/icon-wrapper'
import NSpace from 'fuckmp-ui/space'
</script>
