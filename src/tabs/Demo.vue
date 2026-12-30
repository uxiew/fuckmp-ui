<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · Naive UI 四种页签形态与手势切换</text>
    <text class="demo-heading">Tabs 标签页</text>
    <view class="demo-card">
      <text class="demo-section-title">线形页签（line）与声明式 NTabPane</text>
      <NTabs v-model:value="tab" animated data-demo-source>
        <NTabPane name="overview" tab="概览">
          <text class="demo-copy">零虚拟 DOM 编译直出原生 WXML，指示条随当前项平滑滑动。</text>
        </NTabPane>
        <NTabPane name="perf" tab="性能">
          <text class="demo-copy">单拍 setData 聚合下发，内联容器零组件实例开销。</text>
        </NTabPane>
        <NTabPane name="skyline" tab="Skyline">
          <text class="demo-copy">WebView 与 Skyline（glass-easel）双引擎一致渲染。</text>
        </NTabPane>
      </NTabs>
      <text class="demo-result">当前页签：{{ tab }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">条形（bar）与胶囊分段（segment，移动端推荐）</text>
      <NTabs v-model:value="barTab" type="bar" :options="barOptions">
        <text class="demo-copy">Bar 模式激活视图：{{ barTab }}</text>
      </NTabs>
      <view style="margin-top: 14px">
        <NTabs v-model:value="segmentTab" type="segment" :options="segmentOptions">
          <text class="demo-copy">当前引擎：{{ segmentTab }}</text>
        </NTabs>
      </view>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">可动态增删卡片页签（card · closable · addable）</text>
      <NTabs
        v-model:value="cardTab"
        type="card"
        size="small"
        closable
        addable
        :options="options"
        @close="onCloseCardTab"
        @add="onAddCardTab"
      >
        <text class="demo-copy">卡片视图：{{ cardTab }}（共 {{ options.length }} 项）</text>
      </NTabs>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTabPane from 'fuckmp-ui/tab-pane'
import NTabs from 'fuckmp-ui/tabs'

const tab = ref('overview')
const barTab = ref('daily')
const segmentTab = ref('skyline')
const cardTab = ref('tab-1')

const barOptions = [
  { name: 'daily', tab: '日榜' },
  { name: 'weekly', tab: '周榜' },
  { name: 'monthly', tab: '月榜' }
]

const segmentOptions = [
  { name: 'webview', tab: 'WebView' },
  { name: 'skyline', tab: 'Skyline' },
  { name: 'wxs', tab: 'WXS' }
]

const options = ref([
  { name: 'tab-1', tab: '页面 1' },
  { name: 'tab-2', tab: '页面 2' }
])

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
  options.value = [...options.value, { name, tab: '页面 ' + idx }]
  cardTab.value = name
}
</script>
