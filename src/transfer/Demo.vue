<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 移动端宽幅分段页签穿梭面板</text>
    <text class="demo-heading">Transfer 穿梭框</text>
    <view class="demo-card">
      <text class="demo-section-title">搜索过滤、全选加入与已选清单（已选 {{ selected.length }} 项）</text>
      <NTransfer v-model:value="selected" :options="modules" source-filterable data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTransfer from 'fuckmp-ui/transfer'
import type { TransferOption, TransferValue } from 'fuckmp-ui/transfer/types'

const selected = ref<TransferValue[]>(['wxml', 'skyline'])

const modules: TransferOption[] = [
  { label: 'WXML 静态折叠器', value: 'wxml' },
  { label: 'Skyline 双引擎校验', value: 'skyline' },
  { label: 'WXS 视图层内联', value: 'wxs' },
  { label: 'setData 路径缓存', value: 'setdata' },
  { label: '虚拟 DOM 兼容层（锁定）', value: 'vdom', disabled: true }
]
</script>
