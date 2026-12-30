<template fmp-mode="native">
  <view class="fmp-ui-pagination" :class="[
    'fmp-ui-pagination--' + mergedSize,
    { 'fmp-ui-pagination--disabled': props.disabled }
  ]">
    <button class="fmp-ui-pagination__btn"
      :class="{ 'fmp-ui-pagination__btn--disabled': !canPrev }"
      :hover-class="canPrev ? 'fmp-ui-pagination__btn--pressed' : 'none'"
      :disabled="!canPrev" aria-label="上一页" @tap="prevPage">
      <text>{{ props.prevText }}</text>
    </button>

    <view v-if="props.simple" class="fmp-ui-pagination__simple">
      <text class="fmp-ui-pagination__simple-current">{{ currentPage }}</text>
      <text class="fmp-ui-pagination__simple-sep"> / </text>
      <text class="fmp-ui-pagination__simple-total">{{ totalPages }}</text>
    </view>

    <view v-else class="fmp-ui-pagination__pages">
      <button v-for="entry in pageEntries" :key="entry.key"
        class="fmp-ui-pagination__item"
        :class="{
          'fmp-ui-pagination__item--active': entry.active,
          'fmp-ui-pagination__item--ellipsis': entry.ellipsis
        }"
        :hover-class="props.disabled ? 'none' : 'fmp-ui-pagination__item--pressed'"
        :disabled="props.disabled"
        @tap="goToPage(entry.target)">
        <text>{{ entry.label }}</text>
      </button>
    </view>

    <button class="fmp-ui-pagination__btn"
      :class="{ 'fmp-ui-pagination__btn--disabled': !canNext }"
      :hover-class="canNext ? 'fmp-ui-pagination__btn--pressed' : 'none'"
      :disabled="!canNext" aria-label="下一页" @tap="nextPage">
      <text>{{ props.nextText }}</text>
    </button>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PaginationProps, PaginationSize } from './types'

defineOptions({ name: 'NPagination' })

const props = withDefaults(defineProps<PaginationProps>(), {
  pageCount: 1,
  itemCount: -1,
  pageSize: 10,
  pageSlot: 5,
  simple: false,
  disabled: false,
  size: 'medium',
  prevText: '‹',
  nextText: '›'
})

const page = defineModel<number>('page', { default: 1 })
const emit = defineEmits<{ change: [page: number] }>()

const mergedSize = computed<PaginationSize>(() => props.size || 'medium')

const totalPages = computed(() => {
  if (typeof props.itemCount === 'number' && props.itemCount >= 0) {
    const perPage = Math.max(1, Math.floor(props.pageSize || 10))
    return Math.max(1, Math.ceil(props.itemCount / perPage))
  }
  return Math.max(1, Math.floor(props.pageCount || 1))
})

const currentPage = computed(() => Math.min(totalPages.value, Math.max(1, Math.floor(page.value || 1))))
const canPrev = computed(() => !props.disabled && currentPage.value > 1)
const canNext = computed(() => !props.disabled && currentPage.value < totalPages.value)

interface PageEntry {
  key: string
  label: string
  target: number
  active: boolean
  ellipsis: boolean
}

const pageEntries = computed<PageEntry[]>(() => {
  const total = totalPages.value
  const cur = currentPage.value
  const slot = Math.max(5, Math.floor(props.pageSlot || 5))
  const entries: PageEntry[] = []

  if (total <= slot) {
    for (let p = 1; p <= total; p++) {
      entries.push({ key: `p-${p}`, label: String(p), target: p, active: p === cur, ellipsis: false })
    }
    return entries
  }

  const windowRadius = Math.max(1, Math.floor((slot - 3) / 2))
  let left = Math.max(2, cur - windowRadius)
  let right = Math.min(total - 1, cur + windowRadius)

  if (cur - 1 <= windowRadius) {
    right = Math.min(total - 1, 1 + (slot - 2))
  }
  if (total - cur <= windowRadius) {
    left = Math.max(2, total - (slot - 2))
  }

  entries.push({ key: 'p-1', label: '1', target: 1, active: cur === 1, ellipsis: false })

  if (left > 2) {
    const jumpBack = Math.max(1, cur - (slot - 2))
    entries.push({ key: 'prev-more', label: '…', target: jumpBack, active: false, ellipsis: true })
  }

  for (let p = left; p <= right; p++) {
    entries.push({ key: `p-${p}`, label: String(p), target: p, active: p === cur, ellipsis: false })
  }

  if (right < total - 1) {
    const jumpForward = Math.min(total, cur + (slot - 2))
    entries.push({ key: 'next-more', label: '…', target: jumpForward, active: false, ellipsis: true })
  }

  entries.push({ key: `p-${total}`, label: String(total), target: total, active: cur === total, ellipsis: false })
  return entries
})

function goToPage(target: number) {
  if (props.disabled) return
  const clamped = Math.min(totalPages.value, Math.max(1, Math.floor(target)))
  if (clamped === currentPage.value) return
  page.value = clamped
  emit('change', clamped)
}

function prevPage() {
  if (!canPrev.value) return
  goToPage(currentPage.value - 1)
}

function nextPage() {
  if (!canNext.value) return
  goToPage(currentPage.value + 1)
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-pagination {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  row-gap: 6px;
}
.fmp-ui-pagination--disabled { opacity: 0.62; }
.fmp-ui-pagination__pages {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  row-gap: 6px;
}
.fmp-ui-pagination__btn,
.fmp-ui-pagination__item {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 28px;
  height: 28px;
  margin: 0 2px;
  padding: 0 6px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 3px);
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.14s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-pagination__btn--pressed,
.fmp-ui-pagination__item--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
  transform: scale(0.96);
}
.fmp-ui-pagination--small .fmp-ui-pagination__btn,
.fmp-ui-pagination--small .fmp-ui-pagination__item {
  min-width: 24px;
  height: 24px;
  padding: 0 5px;
  font-size: 12px;
}
.fmp-ui-pagination--large .fmp-ui-pagination__btn,
.fmp-ui-pagination--large .fmp-ui-pagination__item {
  min-width: 34px;
  height: 34px;
  padding: 0 8px;
  font-size: 14px;
}
.fmp-ui-pagination__btn::after,
.fmp-ui-pagination__item::after { border: 0; }
.fmp-ui-pagination__item--active {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
  background: rgba(24, 160, 88, 0.08);
  font-weight: 600;
}
.fmp-ui-pagination__item--ellipsis {
  border-color: transparent;
  background: transparent;
  color: rgb(118, 124, 130);
}
.fmp-ui-pagination__btn--disabled {
  opacity: 0.42;
}
.fmp-ui-pagination__simple {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 10px;
  font-size: 13px;
}
.fmp-ui-pagination__simple-current {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-pagination__simple-sep,
.fmp-ui-pagination__simple-total {
  color: rgb(118, 124, 130);
}
</style>
