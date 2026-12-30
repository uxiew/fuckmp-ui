<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">H5 五级标题</text>
    <view class="demo-card">
      <text class="demo-section-title">语义边条 prefix="bar" 与状态色</text>
      <NH5 prefix="bar" type="primary" data-demo-source>
        <text>Naive UI 风格五级标题（15px）</text>
      </NH5>
      <NH5 prefix="bar" type="info">
        <text>信息态装饰竖条五级标题</text>
      </NH5>
      <NH5>
        <text>默认无边条五级标题</text>
      </NH5>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NH5 from 'fuckmp-ui/h5'
</script>
