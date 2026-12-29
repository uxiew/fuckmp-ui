<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">Slider 滑块</text>
    <view class="demo-card">
      <text class="demo-section-title">原生滑块跟手更新与步长控制</text>
      <NSpace :vertical="true" :size="12">
        <NSlider v-model:value="volume" show-tooltip data-demo-source />
        <NSlider v-model:value="stepValue" :min="0" :max="100" :step="10" show-tooltip active-color="#2080f0" />
        <NSlider v-model:value="fixedValue" disabled show-tooltip />
      </NSpace>
      <text class="demo-result">当前音量：{{ volume }} · 步进档位：{{ stepValue }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NSlider from 'fuckmp-ui/slider'
import NSpace from 'fuckmp-ui/space'

const volume = ref(42)
const stepValue = ref(60)
const fixedValue = ref(30)
</script>
