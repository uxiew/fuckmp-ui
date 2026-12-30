<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">H4 四级标题</text>
    <view class="demo-card">
      <text class="demo-section-title">语义边条 prefix="bar" 与状态色</text>
      <NH4 prefix="bar" type="primary" data-demo-source>
        <text>Naive UI 风格四级标题（16px）</text>
      </NH4>
      <NH4 prefix="bar" type="info">
        <text>信息态装饰竖条四级标题</text>
      </NH4>
      <NH4>
        <text>默认无边条四级标题</text>
      </NH4>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NH4 from 'fuckmp-ui/h4'
</script>
