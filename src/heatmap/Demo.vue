<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 7 行周矩阵与触控格点提示</text>
    <text class="demo-heading">Heatmap 热力图</text>
    <view class="demo-card">
      <text class="demo-section-title">点击任意色块查看当日构建频次</text>
      <NHeatmap :data="records" :weeks="16" unit="次构建" data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import NHeatmap from 'fuckmp-ui/heatmap'
import type { HeatmapDatum } from 'fuckmp-ui/heatmap/types'

const records = ref<HeatmapDatum[]>([])

onMounted(() => {
  const items: HeatmapDatum[] = []
  for (let idx = 0; idx < 112; idx += 1) {
    items.push({
      date: `第 ${idx + 1} 天`,
      value: (idx * 7 + (idx % 5) * 3) % 11
    })
  }
  records.value = items
})
</script>
