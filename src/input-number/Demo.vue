<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单</text>
    <text class="demo-heading">InputNumber 数字输入</text>
    <view class="demo-card">
      <text class="demo-section-title">步进与上下限守卫</text>
      <NInputNumber v-model:value="quantity" :min="1" :max="10" :step="1" data-demo-source />
      <text class="demo-result">当前数量：{{ quantity }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">小数精度、前后缀与禁用</text>
      <NSpace :vertical="true" :size="10">
        <NInputNumber v-model:value="price" :min="0" :step="0.5" :precision="2">
          <template #prefix><text style="margin-right: 4px">¥</text></template>
        </NInputNumber>
        <NInputNumber :value="5" disabled />
      </NSpace>
      <text class="demo-result">单价：¥{{ price }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NInputNumber from 'fuckmp-ui/input-number'
import NSpace from 'fuckmp-ui/space'

const quantity = ref(2)
const price = ref(19.5)
</script>
