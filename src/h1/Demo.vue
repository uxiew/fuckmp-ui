<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">H1 一级标题</text>
    <view class="demo-card">
      <text class="demo-section-title">语义边条 prefix="bar" 与状态色</text>
      <NH1 prefix="bar" type="primary" data-demo-source>
        <text>Naive UI 风格一级标题（28px）</text>
      </NH1>
      <NH1 prefix="bar" type="info">
        <text>信息态装饰竖条一级标题</text>
      </NH1>
      <NH1>
        <text>默认无边条一级标题</text>
      </NH1>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NH1 from 'fuckmp-ui/h1'
</script>
