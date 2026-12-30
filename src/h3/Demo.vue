<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">H3 三级标题</text>
    <view class="demo-card">
      <text class="demo-section-title">语义边条 prefix="bar" 与状态色</text>
      <NH3 prefix="bar" type="primary" data-demo-source>
        <text>Naive UI 风格三级标题（18px）</text>
      </NH3>
      <NH3 prefix="bar" type="info">
        <text>信息态装饰竖条三级标题</text>
      </NH3>
      <NH3>
        <text>默认无边条三级标题</text>
      </NH3>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NH3 from 'fuckmp-ui/h3'
</script>
