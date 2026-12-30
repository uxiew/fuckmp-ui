<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 触底增量加载与防重入锁</text>
    <text class="demo-heading">InfiniteScroll 无限滚动</text>
    <view class="demo-card">
      <text class="demo-section-title">下滑触底自动追加（共 {{ list.length }} / 18 条）</text>
      <NInfiniteScroll :height="190" :loading="busy" :finished="done" @load="loadMore" data-demo-source>
        <view
          v-for="row in list"
          :key="row.id"
          style="padding: 10px 12px; border-bottom: 1px solid rgb(239, 239, 245);"
        >
          <text style="font-size: 13px; color: rgb(51, 54, 57);">{{ row.title }}</text>
        </view>
      </NInfiniteScroll>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NInfiniteScroll from 'fuckmp-ui/infinite-scroll'

interface FeedRow {
  id: string
  title: string
}

const list = ref<FeedRow[]>([
  { id: 'r-1', title: '日志流水记录 #1' },
  { id: 'r-2', title: '日志流水记录 #2' },
  { id: 'r-3', title: '日志流水记录 #3' },
  { id: 'r-4', title: '日志流水记录 #4' },
  { id: 'r-5', title: '日志流水记录 #5' },
  { id: 'r-6', title: '日志流水记录 #6' }
])
const busy = ref(false)
const done = ref(false)

function loadMore() {
  if (busy.value || done.value) return
  busy.value = true
  setTimeout(() => {
    const start = list.value.length
    const nextBatch: FeedRow[] = []
    for (let i = 0; i < 6; i += 1) {
      const n = start + i + 1
      nextBatch.push({ id: `r-${n}`, title: `日志流水记录 #${n}` })
    }
    list.value = [...list.value, ...nextBatch]
    busy.value = false
    if (list.value.length >= 18) {
      done.value = true
    }
  }, 320)
}
</script>
