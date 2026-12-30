<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联</text>
    <text class="demo-heading">ButtonGroup 按钮组</text>
    <view class="demo-card">
      <text class="demo-section-title">水平与纵向紧凑排列</text>
      <NButtonGroup size="medium" data-demo-source>
        <text class="demo-tile">左操作</text>
        <text class="demo-tile">中操作</text>
        <text class="demo-tile">右操作</text>
      </NButtonGroup>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">纵向按钮组</text>
      <NButtonGroup :vertical="true" size="small">
        <text class="demo-tile">上移</text>
        <text class="demo-tile">下移</text>
      </NButtonGroup>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NButtonGroup from 'fuckmp-ui/button-group'
</script>
