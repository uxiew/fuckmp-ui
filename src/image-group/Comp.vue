<template fmp-mode="native">
  <view class="fmp-ui-image-group" :style="gridGapStyle">
    <view
      v-for="cell in cells"
      :key="cell.rowKey"
      class="fmp-ui-image-group__cell"
      :style="cell.cellStyle"
      hover-class="fmp-ui-image-group__cell--pressed"
      @tap="onPreview(cell)"
    >
      <image
        class="fmp-ui-image-group__img"
        :style="imgStyle"
        :src="cell.src"
        :mode="props.mode || 'aspectFill'"
        lazy-load
      />
      <text v-if="cell.caption" class="fmp-ui-image-group__caption">{{ cell.caption }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ImageGroupItem, ImageGroupProps } from './types'

interface GalleryCellView {
  rowKey: string
  index: number
  src: string
  caption: string
  cellStyle: string
}

defineOptions({ name: 'NImageGroup' })

const props = withDefaults(defineProps<ImageGroupProps>(), {
  urls: () => [],
  items: () => [],
  columns: 3,
  gap: 8,
  height: 88,
  radius: 6,
  mode: 'aspectFill',
  previewDisabled: false
})

const emit = defineEmits<{
  preview: [payload: { index: number; current: string; urls: string[] }]
}>()

const cells = ref<GalleryCellView[]>([])
const allUrls = ref<string[]>([])

const gridGapStyle = computed(() => {
  const g = Math.max(0, Math.floor(props.gap ?? 8))
  return `row-gap: ${g}px; column-gap: ${g}px;`
})

const imgStyle = computed(() => {
  const h = Math.max(40, Math.floor(props.height || 88))
  const r = Math.max(0, Math.floor(props.radius ?? 6))
  return `height: ${h}px; border-radius: ${r}px;`
})

watch(
  () => [props.items, props.urls, props.columns, props.gap],
  () => {
    const rawItems: ImageGroupItem[] =
      Array.isArray(props.items) && props.items.length > 0
        ? props.items
        : (Array.isArray(props.urls) ? props.urls : []).map((u, idx) => ({ key: `${idx}`, src: u }))
    const cols = Math.max(1, Math.min(6, Math.floor(props.columns || 3)))
    const g = Math.max(0, Math.floor(props.gap ?? 8))
    const subtract = ((cols - 1) * g) / cols
    const widthCss = cols === 1 ? '100%' : `calc(${(100 / cols).toFixed(4)}% - ${subtract.toFixed(2)}px)`
    const nextCells: GalleryCellView[] = []
    const nextUrls: string[] = []
    for (let i = 0; i < rawItems.length; i += 1) {
      const it = rawItems[i]
      if (!it || !it.src) continue
      nextUrls.push(it.src)
      nextCells.push({
        rowKey: it.key || `img-${i}`,
        index: nextUrls.length - 1,
        src: it.src,
        caption: it.caption || '',
        cellStyle: `width: ${widthCss};`
      })
    }
    cells.value = nextCells
    allUrls.value = nextUrls
  },
  { immediate: true }
)

function onPreview(cell: GalleryCellView) {
  const urls = allUrls.value
  emit('preview', { index: cell.index, current: cell.src, urls })
  if (props.previewDisabled || urls.length === 0) return
  const host = (globalThis as unknown as {
    wx?: { previewImage?: (opts: { current: string; urls: string[] }) => void }
  }).wx
  if (host && typeof host.previewImage === 'function') {
    host.previewImage({ current: cell.src, urls })
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-image-group {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
}
.fmp-ui-image-group__cell {
  display: flex;
  flex-direction: column;
  transition: transform 0.16s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-image-group__cell--pressed {
  opacity: 0.88;
  transform: scale(0.98);
}
.fmp-ui-image-group__img {
  width: 100%;
  background: rgb(243, 243, 245);
}
.fmp-ui-image-group__caption {
  margin-top: 4px;
  overflow: hidden;
  color: rgb(118, 124, 130);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
