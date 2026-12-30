<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单</text>
    <text class="demo-heading">RadioButton 按钮式单选</text>
    <view class="demo-card">
      <text class="demo-section-title">与 NRadioGroup 原生 relations 双向联动</text>
      <NRadioGroup v-model:value="engine">
        <NSpace :size="8" data-demo-source>
          <NRadioButton value="skyline" label="Skyline 引擎" />
          <NRadioButton value="webview" label="WebView 引擎" />
          <NRadioButton value="legacy" label="旧版禁用" disabled />
        </NSpace>
      </NRadioGroup>
      <text class="demo-result">当前选中：{{ engine }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NRadioButton from 'fuckmp-ui/radio-button'
import NRadioGroup from 'fuckmp-ui/radio-group'
import NSpace from 'fuckmp-ui/space'

const engine = ref('skyline')
</script>
