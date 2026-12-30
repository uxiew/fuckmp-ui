<template fmp-mode="native">
  <text
    class="fmp-ui-gradient-text"
    :class="{ 'fmp-ui-gradient-text--webview': !isSkyline }"
    :style="textStyle"
  >{{ props.text }}<slot /></text>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { GradientTextProps } from './types'

defineOptions({ name: 'NGradientText' })

const props = withDefaults(defineProps<GradientTextProps>(), {
  text: '',
  type: 'primary',
  size: 16,
  deg: 252,
  from: '',
  to: ''
})

const isSkyline = ref(false)

onMounted(() => {
  const g = globalThis as unknown as {
    getCurrentPages?: () => Array<{ renderer?: string }>
  }
  if (typeof g.getCurrentPages === 'function') {
    const pages = g.getCurrentPages()
    const current = pages.length > 0 ? pages[pages.length - 1] : undefined
    if (current && current.renderer === 'skyline') {
      isSkyline.value = true
    }
  }
})

const textStyle = computed(() => {
  const rawS = props.size
  const sz = rawS === undefined || rawS === '' ? '16px' : typeof rawS === 'number' ? `${rawS}px` : rawS
  let start = props.from
  let end = props.to
  if (!start || !end) {
    if (props.type === 'info') {
      start = start || 'rgba(32, 128, 240, 0.6)'
      end = end || '#2080f0'
    } else if (props.type === 'warning') {
      start = start || 'rgba(240, 160, 32, 0.6)'
      end = end || '#f0a020'
    } else if (props.type === 'error') {
      start = start || 'rgba(208, 48, 80, 0.6)'
      end = end || '#d03050'
    } else {
      start = start || 'rgba(24, 160, 88, 0.6)'
      end = end || '#18a058'
    }
  }
  const rawDeg = props.deg === undefined ? 252 : +props.deg
  const angle = rawDeg === rawDeg ? rawDeg : 252
  if (isSkyline.value) {
    return `font-size: ${sz}; color: ${end};`
  }
  return `font-size: ${sz}; background-image: linear-gradient(${angle}deg, ${start} 0%, ${end} 100%);`
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-gradient-text {
  font-weight: 600;
  line-height: 1.4;
}
.fmp-ui-gradient-text--webview {
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
</style>
