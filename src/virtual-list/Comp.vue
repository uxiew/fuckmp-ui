<template fmp-mode="native">
  <scroll-view
    scroll-y
    class="fmp-ui-virtual-list"
    :style="viewportStyle"
    @scroll="onScroll"
  >
    <view class="fmp-ui-virtual-list__phantom" :style="phantomStyle">
      <view class="fmp-ui-virtual-list__window" :style="windowStyle">
        <view
          v-for="row in visibleItems"
          :key="row.rowKey"
          class="fmp-ui-virtual-list__row"
          :style="rowHeightStyle"
          hover-class="fmp-ui-virtual-list__row--pressed"
          @tap="onItemTap(row)"
        >
          <view class="fmp-ui-virtual-list__main">
            <text class="fmp-ui-virtual-list__label">{{ row.label }}</text>
            <text v-if="row.description" class="fmp-ui-virtual-list__desc">{{ row.description }}</text>
          </view>
          <text v-if="row.extra" class="fmp-ui-virtual-list__extra">{{ row.extra }}</text>
        </view>
      </view>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { VirtualListItem, VirtualListProps } from './types'

interface VirtualRowView {
  rowKey: string
  index: number
  label: string
  description: string
  extra: string
  raw: VirtualListItem
}

defineOptions({ name: 'NVirtualList' })

const props = withDefaults(defineProps<VirtualListProps>(), {
  items: () => [],
  itemSize: 48,
  height: 240,
  overscan: 3
})

const emit = defineEmits<{
  scroll: [scrollTop: number]
  itemClick: [payload: { index: number; item: VirtualListItem }]
}>()

const scrollTop = ref(0)
const visibleItems = ref<VirtualRowView[]>([])
const offsetY = ref(0)

const safeItemSize = computed(() => Math.max(24, Math.floor(props.itemSize || 48)))
const safeHeight = computed(() => Math.max(96, Math.floor(props.height || 240)))

const viewportStyle = computed(() => `height: ${safeHeight.value}px;`)
const rowHeightStyle = computed(() => `height: ${safeItemSize.value}px;`)
const phantomStyle = computed(() => {
  const count = Array.isArray(props.items) ? props.items.length : 0
  return `height: ${count * safeItemSize.value}px;`
})
const windowStyle = computed(() => `transform: translateY(${offsetY.value}px);`)

watch(
  () => [props.items, safeItemSize.value, safeHeight.value, props.overscan, scrollTop.value],
  () => {
    const src = Array.isArray(props.items) ? props.items : []
    const total = src.length
    if (total === 0) {
      visibleItems.value = []
      offsetY.value = 0
      return
    }
    const rowH = safeItemSize.value
    const winCount = Math.ceil(safeHeight.value / rowH)
    const pad = Math.max(1, Math.floor(props.overscan ?? 3))
    const maxFirst = Math.max(0, total - winCount)
    const rawFirst = Math.min(maxFirst, Math.max(0, Math.floor(scrollTop.value / rowH)))
    const start = Math.max(0, rawFirst - pad)
    const end = Math.min(total, rawFirst + winCount + pad)
    const slice: VirtualRowView[] = []
    for (let i = start; i < end; i += 1) {
      const it = src[i]
      if (!it) continue
      slice.push({
        rowKey: `${it.key}`,
        index: i,
        label: it.label,
        description: it.description || '',
        extra: it.extra || '',
        raw: it
      })
    }
    offsetY.value = start * rowH
    visibleItems.value = slice
  },
  { immediate: true }
)

function onScroll(event: { detail?: { scrollTop?: number } }) {
  const nextTop = Math.max(0, Math.floor(event?.detail?.scrollTop ?? 0))
  const rowH = safeItemSize.value
  // 仅当跨行阈值变化时才触发窗口切片更新，压降滚动期间跨线程 setData 频次
  if (Math.floor(nextTop / rowH) !== Math.floor(scrollTop.value / rowH)) {
    scrollTop.value = nextTop
  }
  emit('scroll', nextTop)
}

function onItemTap(row: VirtualRowView) {
  emit('itemClick', { index: row.index, item: row.raw })
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-virtual-list {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-virtual-list__phantom {
  position: relative;
  width: 100%;
}
.fmp-ui-virtual-list__window {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
}
.fmp-ui-virtual-list__row {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 0 14px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-virtual-list__row--pressed {
  background: rgb(245, 245, 248);
}
.fmp-ui-virtual-list__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
.fmp-ui-virtual-list__label {
  overflow: hidden;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fmp-ui-virtual-list__desc {
  overflow: hidden;
  color: rgb(142, 148, 156);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fmp-ui-virtual-list__extra {
  flex-shrink: 0;
  margin-left: 10px;
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
</style>
