<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单</text>
    <text class="demo-heading">Switch 开关</text>
    <view class="demo-card">
      <text class="demo-section-title">基础、橡皮筋按压与禁用</text>
      <NSpace align="center">
        <NSwitch v-model:value="active" data-demo-source />
        <NSwitch :value="active" disabled />
        <NSwitch size="small" :value="true" />
        <NSwitch size="large" :value="true" />
        <NSwitch :round="false" :value="true" />
      </NSpace>
      <text class="demo-result">当前：{{ active ? '开' : '关' }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">自定义值、加载态与轨道文字插槽</text>
      <NSpace align="center">
        <NSwitch v-model:value="mode" checked-value="skyline" unchecked-value="webview">
          <template #checked>Skyline</template>
          <template #unchecked>WebView</template>
        </NSwitch>
        <NSwitch :value="true" loading />
      </NSpace>
      <text class="demo-result">渲染模式：{{ mode }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NSwitch from 'fuckmp-ui/switch'
import NSpace from 'fuckmp-ui/space'

const active = ref(true)
const mode = ref<'skyline' | 'webview'>('skyline')
</script>
