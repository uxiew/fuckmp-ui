<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期内联</text>
    <text class="demo-heading">LayoutFooter 布局底栏</text>
    <view class="demo-card">
      <text class="demo-section-title">页脚状态与版权栏</text>
      <NLayoutFooter :bordered="true" data-demo-source>
        <text>FuckMP UI · 原生微信小程序构建引擎</text>
      </NLayoutFooter>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NLayoutFooter from 'fuckmp-ui/layout-footer'
</script>
