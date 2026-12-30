<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 声明式页签面板</text>
    <text class="demo-heading">TabPane 标签面板</text>
    <view class="demo-card">
      <text class="demo-section-title">支持 if / show / show:lazy 渲染指令与禁用态</text>
      <NTabs v-model:value="active" type="line" data-demo-source>
        <NTabPane name="overview" tab="概览 (if)">
          <text>默认 display-directive="if"：未激活时卸载节点，保持最小 WXML 树。</text>
        </NTabPane>
        <NTabPane name="stateful" tab="保活 (show:lazy)" display-directive="show:lazy">
          <text>首次切入后挂载并缓存内部表单状态（{{ counter }} 次点击）。</text>
          <view style="margin-top: 8px">
            <NButton size="small" type="primary" @click="bump">状态计数 +1</NButton>
          </view>
        </NTabPane>
        <NTabPane name="locked" tab="已锁定" disabled>
          <text>禁用面板</text>
        </NTabPane>
      </NTabs>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NTabPane from 'fuckmp-ui/tab-pane'
import NTabs from 'fuckmp-ui/tabs'

const active = ref('overview')
const counter = ref(0)

function bump() {
  counter.value += 1
}
</script>
