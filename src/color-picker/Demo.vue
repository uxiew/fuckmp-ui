<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 色板快选与 RGB / Alpha 滑杆调色</text>
    <text class="demo-heading">ColorPicker 颜色选择器</text>
    <view class="demo-card">
      <text class="demo-section-title">点击色块弹出底部调色抽屉（当前：{{ brandColor }}）</text>
      <NColorPicker v-model:value="brandColor" show-alpha data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NColorPicker from 'fuckmp-ui/color-picker'

const brandColor = ref('#18A058')
</script>
