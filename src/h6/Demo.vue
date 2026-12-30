<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">H6 六级标题</text>
    <view class="demo-card">
      <text class="demo-section-title">语义边条 prefix="bar" 与状态色</text>
      <NH6 prefix="bar" type="primary" data-demo-source>
        <text>Naive UI 风格六级标题（14px）</text>
      </NH6>
      <NH6 prefix="bar" type="info">
        <text>信息态装饰竖条六级标题</text>
      </NH6>
      <NH6>
        <text>默认无边条六级标题</text>
      </NH6>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NH6 from 'fuckmp-ui/h6'
</script>
