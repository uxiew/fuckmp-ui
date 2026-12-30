<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">H2 二级标题</text>
    <view class="demo-card">
      <text class="demo-section-title">语义边条 prefix="bar" 与状态色</text>
      <NH2 prefix="bar" type="primary" data-demo-source>
        <text>Naive UI 风格二级标题（22px）</text>
      </NH2>
      <NH2 prefix="bar" type="info">
        <text>信息态装饰竖条二级标题</text>
      </NH2>
      <NH2>
        <text>默认无边条二级标题</text>
      </NH2>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NH2 from 'fuckmp-ui/h2'
</script>
