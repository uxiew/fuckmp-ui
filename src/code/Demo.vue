<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 零 highlight.js 体积语法高亮与行号</text>
    <text class="demo-heading">Code 代码</text>
    <view class="demo-card">
      <text class="demo-section-title">代码块行号与长按可选复制</text>
      <NCode :code="sample" language="ts" show-line-numbers data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NCode from 'fuckmp-ui/code'

const sample = `import NButton from 'fuckmp-ui/button'
// 零虚拟 DOM 编译至原生 Component
const count = ref(42)`
</script>
