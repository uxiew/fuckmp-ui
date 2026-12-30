<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期内联</text>
    <text class="demo-heading">Flex 弹性布局</text>
    <view class="demo-card">
      <text class="demo-section-title">主轴分布与自动换行</text>
      <NFlex size="medium" justify="space-between" align="center" data-demo-source>
        <text class="demo-tile">Flex A</text>
        <text class="demo-tile">Flex B</text>
        <text class="demo-tile">Flex C</text>
      </NFlex>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">纵向堆叠</text>
      <NFlex :size="10" :vertical="true">
        <text class="demo-tile">第一行</text>
        <text class="demo-tile">第二行</text>
      </NFlex>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NFlex from 'fuckmp-ui/flex'
</script>
