<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 编译期内联</text>
    <text class="demo-heading">InputGroup 输入框组</text>
    <view class="demo-card">
      <text class="demo-section-title">前缀标签、输入区与操作组合</text>
      <NInputGroup data-demo-source>
        <text class="demo-tile">https://</text>
        <text class="demo-tile" style="flex: 1;">uxiew.github.io</text>
        <text class="demo-tile">.cn</text>
      </NInputGroup>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NInputGroup from 'fuckmp-ui/input-group'
</script>
