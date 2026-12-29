<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单</text>
    <text class="demo-heading">Rate 评分</text>
    <view class="demo-card">
      <text class="demo-section-title">双向绑定与再次点击清零</text>
      <NRate v-model:value="score" clearable data-demo-source />
      <text class="demo-result">当前评分：{{ score }} 星</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">自定义数量、颜色、尺寸与只读</text>
      <NSpace :vertical="true" :size="10">
        <NRate :value="4" :count="6" size="large" color="#18a058" readonly />
        <NRate :value="2" size="small" disabled />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NRate from 'fuckmp-ui/rate'
import NSpace from 'fuckmp-ui/space'

const score = ref(3)
</script>
