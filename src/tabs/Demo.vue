<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航</text>
    <text class="demo-heading">Tabs 标签页</text>
    <view class="demo-card">
      <text class="demo-section-title">平滑滑动指示条（line）</text>
      <NTabs v-model:value="tab" :options="options" data-demo-source>
        <text v-if="tab === 'park'">PARKLIFE 内容</text>
        <text v-else>ROCKLIFE 内容</text>
      </NTabs>
      <text class="demo-result">当前：{{ tab }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">胶囊分段滑块（segment）与卡片页签（card）</text>
      <NTabs v-model:value="segmentTab" type="segment" :options="segmentOptions">
        <text>当前环境：{{ segmentTab }}</text>
      </NTabs>
      <view style="margin-top: 14px">
        <NTabs v-model:value="cardTab" type="card" size="small" :options="options">
          <text>卡片视图：{{ cardTab }}</text>
        </NTabs>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTabs from 'fuckmp-ui/tabs'

const tab = ref('park')
const segmentTab = ref('webview')
const cardTab = ref('park')
const options = [{ name: 'park', tab: 'PARKLIFE' }, { name: 'rock', tab: 'ROCKLIFE' }]
const segmentOptions = [
  { name: 'webview', tab: 'WebView' },
  { name: 'skyline', tab: 'Skyline' },
  { name: 'wxs', tab: 'WXS' }
]
</script>
