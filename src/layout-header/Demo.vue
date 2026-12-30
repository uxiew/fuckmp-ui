<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期内联</text>
    <text class="demo-heading">LayoutHeader 布局顶栏</text>
    <view class="demo-card">
      <text class="demo-section-title">带分割线与深色反转顶栏</text>
      <NLayoutHeader :bordered="true" data-demo-source>
        <text style="font-weight: 600;">控制台顶栏 · 亮色模式</text>
      </NLayoutHeader>
      <NLayoutHeader :inverted="true" :bordered="true">
        <text style="font-weight: 600;">控制台顶栏 · 深色反转</text>
      </NLayoutHeader>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NLayoutHeader from 'fuckmp-ui/layout-header'
</script>
