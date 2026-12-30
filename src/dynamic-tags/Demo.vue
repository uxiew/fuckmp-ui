<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 原地展开增删胶囊</text>
    <text class="demo-heading">DynamicTags 动态标签</text>
    <view class="demo-card">
      <text class="demo-section-title">点击 + 添加或点击 × 移除（上限 5 个）</text>
      <NDynamicTags v-model:value="tags" :max="5" type="primary" data-demo-source />
      <view style="height: 12px;" />
      <NDynamicTags v-model:value="roundTags" round type="info" size="small" add-text="+ 新话题" />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NDynamicTags from 'fuckmp-ui/dynamic-tags'

const tags = ref(['Vue 3', 'Skyline', '零 VDOM'])
const roundTags = ref(['小程序', 'Naive UI'])
</script>
