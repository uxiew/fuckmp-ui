<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 联想建议与双阶段退场</text>
    <text class="demo-heading">AutoComplete 自动填充</text>
    <view class="demo-card" style="padding-bottom: 140px;">
      <text class="demo-section-title">邮箱后缀实时联想补全</text>
      <NAutoComplete v-model:value="email" :options="emailSuggestions" clearable placeholder="输入邮箱前缀" data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NAutoComplete from 'fuckmp-ui/auto-complete'

const email = ref('dev')

const emailSuggestions = computed(() => {
  const raw = email.value || ''
  const atIdx = raw.indexOf('@')
  const prefix = atIdx >= 0 ? raw.slice(0, atIdx) : raw
  if (!prefix) return []
  return [`${prefix}@example.com`, `${prefix}@qq.com`, `${prefix}@163.com`]
})
</script>
