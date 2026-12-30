<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">Ol 有序列表</text>
    <view class="demo-card">
      <text class="demo-section-title">步骤编号排版容器</text>
      <NOl data-demo-source>
        <text>1. 编写标准 Vue 3 script setup 单文件组件</text>
        <text>2. 执行 fuckmp build 生成原生 WXML / WXSS / JS</text>
        <text>3. 在 WebView 与 Skyline 双引擎直接运行</text>
      </NOl>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NOl from 'fuckmp-ui/ol'
</script>
