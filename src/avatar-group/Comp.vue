<template fmp-mode="native">
  <view
    class="fmp-ui-avatar-group"
    :class="{ 'fmp-ui-avatar-group--expanded': expanded }"
    @tap="toggleExpand"
  >
    <view
      v-for="item in visibleList"
      :key="item.rowKey"
      class="fmp-ui-avatar-group__item"
      :class="{
        'fmp-ui-avatar-group__item--round': props.round,
        'fmp-ui-avatar-group__item--offset': !item.isFirst
      }"
      :style="item.boxStyle"
      @tap.stop="onItemTap(item)"
    >
      <image
        v-if="item.src"
        class="fmp-ui-avatar-group__img"
        :class="{ 'fmp-ui-avatar-group__img--round': props.round }"
        :src="item.src"
        mode="aspectFill"
      />
      <text v-else class="fmp-ui-avatar-group__text">{{ item.label }}</text>
    </view>

    <view
      v-if="restCount > 0"
      class="fmp-ui-avatar-group__item fmp-ui-avatar-group__rest"
      :class="{
        'fmp-ui-avatar-group__item--round': props.round,
        'fmp-ui-avatar-group__item--offset': visibleList.length > 0
      }"
      :style="restStyle"
      @tap.stop="onRestTap"
    >
      <text class="fmp-ui-avatar-group__rest-text">+{{ restCount }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { AvatarGroupOption, AvatarGroupProps } from './types'

interface AvatarCellView {
  rowKey: string
  isFirst: boolean
  src: string
  label: string
  boxStyle: string
  raw: AvatarGroupOption
}

defineOptions({ name: 'NAvatarGroup' })

const props = withDefaults(defineProps<AvatarGroupProps>(), {
  options: () => [],
  max: 4,
  size: 'medium',
  round: true,
  expandOnTap: true
})

const emit = defineEmits<{
  itemClick: [option: AvatarGroupOption]
  restClick: [restCount: number]
}>()

const expanded = ref(false)
const visibleList = ref<AvatarCellView[]>([])
const restCount = ref(0)

const sizePx = computed(() => {
  const s = props.size
  if (typeof s === 'number' && s > 0) return Math.floor(s)
  if (s === 'small') return 28
  if (s === 'large') return 44
  return 36
})

const restStyle = computed(() => {
  const px = sizePx.value
  return `width: ${px}px; height: ${px}px;`
})

const palette = ['#18a058', '#2080f0', '#f0a020', '#7c3aed', '#0d9488']

watch(
  () => [props.options, props.max, sizePx.value],
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const cap = Math.floor(props.max || 0)
    const sliceLen = cap > 0 && src.length > cap ? cap : src.length
    const px = sizePx.value
    const next: AvatarCellView[] = []
    for (let i = 0; i < sliceLen; i += 1) {
      const opt = src[i]
      if (!opt) continue
      const bg = opt.background || palette[i % palette.length] || '#18a058'
      const fallback = (opt.text || opt.name || '?').slice(0, 1)
      next.push({
        rowKey: opt.key || `${i}-${opt.name || fallback}`,
        isFirst: i === 0,
        src: opt.src || '',
        label: fallback,
        boxStyle: `width: ${px}px; height: ${px}px; background: ${bg};`,
        raw: opt
      })
    }
    visibleList.value = next
    restCount.value = Math.max(0, src.length - sliceLen)
  },
  { immediate: true }
)

function toggleExpand() {
  if (!props.expandOnTap) return
  expanded.value = !expanded.value
}

function onItemTap(item: AvatarCellView) {
  if (props.expandOnTap) {
    expanded.value = !expanded.value
  }
  emit('itemClick', item.raw)
}

function onRestTap() {
  if (props.expandOnTap) {
    expanded.value = !expanded.value
  }
  emit('restClick', restCount.value)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-avatar-group {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
}
.fmp-ui-avatar-group__item {
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-sizing: border-box;
  border: 2px solid var(--fmp-ui-surface, #ffffff);
  border-radius: 6px;
  transition: margin-left 0.24s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-avatar-group__item--round {
  border-radius: 50%;
}
.fmp-ui-avatar-group__item--offset {
  margin-left: -10px;
}
.fmp-ui-avatar-group--expanded .fmp-ui-avatar-group__item--offset {
  margin-left: 4px;
}
.fmp-ui-avatar-group__img {
  width: 100%;
  height: 100%;
  border-radius: 4px;
}
.fmp-ui-avatar-group__img--round {
  border-radius: 50%;
}
.fmp-ui-avatar-group__text {
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}
.fmp-ui-avatar-group__rest {
  background: rgb(239, 239, 245);
}
.fmp-ui-avatar-group__rest-text {
  color: rgb(82, 88, 96);
  font-size: 12px;
  font-weight: 600;
}
</style>
