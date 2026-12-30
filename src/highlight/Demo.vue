<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 嵌套 text 跨行无缝折行</text>
    <text class="demo-heading">Highlight 高亮文本</text>
    <view class="demo-card">
      <text class="demo-section-title">多关键词大小写不敏感匹配</text>
      <NHighlight
        text="FuckMP 编译器直接输出原生 WXML 与 WXSS，在 WebView 和 Skyline 双引擎下保持零 VDOM 开销。"
        :patterns="['Skyline', 'WebView', '零 VDOM']"
        data-demo-source
      />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NHighlight from 'fuckmp-ui/highlight'
</script>
