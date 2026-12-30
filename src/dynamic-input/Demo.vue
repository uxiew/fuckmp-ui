<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 动态单列与键值对列表</text>
    <text class="demo-heading">DynamicInput 动态录入</text>
    <view class="demo-card">
      <text class="demo-section-title">单列上下排序与键值对（preset="pair"）</text>
      <NDynamicInput v-model:value="endpoints" show-sort-button placeholder="填写白名单域名" data-demo-source />
      <view style="height: 14px;" />
      <NDynamicInput v-model:value="headers" preset="pair" :max="4" key-placeholder="Header" value-placeholder="值" />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NDynamicInput from 'fuckmp-ui/dynamic-input'
import type { DynamicInputItem } from 'fuckmp-ui/dynamic-input/types'

const endpoints = ref<DynamicInputItem[]>(['api.example.com', 'cdn.example.com'])
const headers = ref<DynamicInputItem[]>([{ key: 'X-Env', value: 'skyline' }])
</script>
