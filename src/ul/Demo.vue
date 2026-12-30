<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">Ul 无序列表</text>
    <view class="demo-card">
      <text class="demo-section-title">无序条目排版容器与对齐模式</text>
      <NUl data-demo-source>
        <text>• 零虚拟 DOM 编译期静态模板映射</text>
        <text>• 同拍最小路径 setData 自动折叠</text>
        <text>• WebView 与 Skyline 双引擎一致渲染</text>
      </NUl>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NUl from 'fuckmp-ui/ul'
</script>
