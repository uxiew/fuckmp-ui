<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联</text>
    <text class="demo-heading">Blockquote 引用块</text>
    <view class="demo-card">
      <text class="demo-section-title">左侧装饰竖条引用排版</text>
      <NBlockquote data-demo-source>
        <text>在保持 Vue 3 Composition API 开发体验的同时，编译产物直接运行于微信原生 Page 与 Component，零虚拟 DOM 开销。</text>
      </NBlockquote>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NBlockquote from 'fuckmp-ui/blockquote'
</script>
