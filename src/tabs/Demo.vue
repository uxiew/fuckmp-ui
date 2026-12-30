<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航</text>
    <text class="demo-heading">Tabs 标签页</text>
    <view class="demo-card">
      <text class="demo-section-title">声明式 NTabPane 与平滑滑动指示条（line）</text>
      <NTabs v-model:value="tab" data-demo-source>
        <NTabPane name="park" tab="PARKLIFE">
          <text>PARKLIFE 内容</text>
        </NTabPane>
        <NTabPane name="rock" tab="ROCKLIFE">
          <text>ROCKLIFE 内容</text>
        </NTabPane>
      </NTabs>
      <text class="demo-result">当前：{{ tab }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">胶囊分段滑块（segment）与可增删卡片页签（card）</text>
      <NTabs v-model:value="segmentTab" type="segment" :options="segmentOptions">
        <text>当前环境：{{ segmentTab }}</text>
      </NTabs>
      <view style="margin-top: 14px">
        <NTabs v-model:value="cardTab" type="card" size="small" closable addable :options="options"
          @close="onCloseCardTab" @add="onAddCardTab">
          <text>卡片视图：{{ cardTab }}</text>
        </NTabs>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTabPane from 'fuckmp-ui/tab-pane'
import NTabs from 'fuckmp-ui/tabs'

const tab = ref('park')
const segmentTab = ref('webview')
const cardTab = ref('park')
const options = ref([
  { name: 'park', tab: 'PARKLIFE' },
  { name: 'rock', tab: 'ROCKLIFE' }
])
const segmentOptions = [
  { name: 'webview', tab: 'WebView' },
  { name: 'skyline', tab: 'Skyline' },
  { name: 'wxs', tab: 'WXS' }
]

function onCloseCardTab(target: string) {
  if (options.value.length <= 1) return
  options.value = options.value.filter(item => item.name !== target)
  if (cardTab.value === target) {
    cardTab.value = options.value[0]?.name ?? ''
  }
}

function onAddCardTab() {
  const idx = options.value.length + 1
  const name = 'tab-' + idx
  options.value = [...options.value, { name, tab: 'TAB ' + idx }]
  cardTab.value = name
}
</script>
