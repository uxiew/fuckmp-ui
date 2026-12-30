<template fmp-mode="native">
  <view
    v-if="props.inline || rendered"
    class="fmp-ui-loading-bar"
    :class="{
      'fmp-ui-loading-bar--fixed': !props.inline,
      'fmp-ui-loading-bar--fading': !props.inline && fading
    }"
    :style="trackStyle"
  >
    <view
      class="fmp-ui-loading-bar__fill"
      :class="'fmp-ui-loading-bar__fill--' + (props.status || 'loading')"
      :style="fillStyle"
    />
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { LoadingBarProps } from './types'

defineOptions({ name: 'NLoadingBar' })

const props = withDefaults(defineProps<LoadingBarProps>(), {
  active: false,
  status: 'loading',
  progress: 0,
  height: 3,
  safeAreaInsetTop: false,
  inline: false
})

const statusBarHeight = ref(0)
const rendered = ref(false)
const fading = ref(false)
const fadeSeq = ref(0)

onMounted(() => {
  const host = (globalThis as unknown as { wx?: { getWindowInfo?: () => { statusBarHeight?: number } } }).wx
  if (host && typeof host.getWindowInfo === 'function') {
    const info = host.getWindowInfo()
    if (info && typeof info.statusBarHeight === 'number') {
      statusBarHeight.value = info.statusBarHeight
    }
  }
})

watch(
  () => props.active,
  next => {
    const seq = fadeSeq.value + 1
    fadeSeq.value = seq
    if (next) {
      fading.value = false
      rendered.value = true
    } else if (rendered.value) {
      if (typeof setTimeout === 'function') {
        fading.value = true
        setTimeout(() => {
          if (fadeSeq.value === seq && !props.active) {
            rendered.value = false
            fading.value = false
          }
        }, 220)
      } else {
        rendered.value = false
        fading.value = false
      }
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  fadeSeq.value = fadeSeq.value + 1
})

const trackStyle = computed(() => {
  const h = Math.max(2, Math.floor(props.height || 3))
  if (props.inline) {
    return `height: ${h}px;`
  }
  const topPx = props.safeAreaInsetTop ? statusBarHeight.value : 0
  return `top: ${topPx}px; height: ${h}px;`
})

const fillStyle = computed(() => {
  const raw = props.progress === undefined ? 0 : +props.progress
  const pct = raw !== raw ? 0 : raw < 0 ? 0 : raw > 100 ? 100 : raw
  const effective = pct > 0 ? pct : props.status === 'loading' ? 68 : 100
  return `width: ${effective}%;`
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-loading-bar {
  overflow: hidden;
  width: 100%;
  border-radius: 999px;
  background: rgba(24, 160, 88, 0.1);
  transition: opacity 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-loading-bar--fixed {
  position: fixed;
  right: 0;
  left: 0;
  z-index: 1200;
  border-radius: 0;
  background: transparent;
}
.fmp-ui-loading-bar--fading {
  opacity: 0;
}
.fmp-ui-loading-bar__fill {
  height: 100%;
  background: var(--fmp-ui-primary-color, #18a058);
  transition:
    width 0.26s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)),
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-loading-bar__fill--error {
  background: var(--fmp-ui-error-color, #d03050);
}
</style>
