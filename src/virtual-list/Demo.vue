<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 2,000 行大数据仅挂载十余个真实节点</text>
    <text class="demo-heading">VirtualList 虚拟列表</text>
    <view class="demo-card">
      <text class="demo-section-title">2,000 条记录丝滑滚动（最近点击：{{ picked }}）</text>
      <NVirtualList :items="hugeList" :item-size="48" :height="240" @item-click="onPick" data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import NVirtualList from 'fuckmp-ui/virtual-list'
import type { VirtualListItem } from 'fuckmp-ui/virtual-list/types'

const picked = ref('未点击')
const hugeList = ref<VirtualListItem[]>([])

onMounted(() => {
  const rows: VirtualListItem[] = []
  for (let i = 0; i < 2000; i += 1) {
    rows.push({
      key: `row-${i + 1}`,
      label: `监控采样指标 #${i + 1}`,
      description: 'setData 序列化耗时 < 0.2ms',
      extra: `${(98 + (i % 20) * 0.1).toFixed(1)}%`
    })
  }
  hugeList.value = rows
})

function onPick(payload: { index: number; item: VirtualListItem }) {
  picked.value = payload.item.label
}
</script>
