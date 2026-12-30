<template fmp-mode="native">
  <view class="fmp-ui-marquee" @tap="onTap">
    <view
      class="fmp-ui-marquee__track"
      :class="{ 'fmp-ui-marquee__track--paused': isPaused }"
      :style="trackStyle"
    >
      <text v-if="props.text" class="fmp-ui-marquee__text">{{ props.text }}</text>
      <slot />
    </view>
    <view
      class="fmp-ui-marquee__track"
      :class="{ 'fmp-ui-marquee__track--paused': isPaused }"
      :style="trackStyle"
      aria-hidden="true"
    >
      <text v-if="props.text" class="fmp-ui-marquee__text">{{ props.text }}</text>
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { MarqueeProps } from './types'

defineOptions({ name: 'NMarquee' })

const props = withDefaults(defineProps<MarqueeProps>(), {
  text: '',
  speed: 14,
  paused: false,
  pauseOnTap: true,
  gap: 36
})

const emit = defineEmits<{ pauseChange: [paused: boolean] }>()

const tapPaused = ref(false)

watch(
  () => props.paused,
  next => {
    tapPaused.value = !!next
  },
  { immediate: true }
)

const isPaused = computed(() => !!props.paused || tapPaused.value)

const trackStyle = computed(() => {
  const dur = Math.max(3, Math.floor(props.speed || 14))
  const pad = Math.max(12, Math.floor(props.gap ?? 36))
  return `animation-duration: ${dur}s; padding-right: ${pad}px;`
})

function onTap() {
  if (!props.pauseOnTap) return
  const next = !tapPaused.value
  tapPaused.value = next
  emit('pauseChange', next)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-marquee {
  display: flex;
  flex-direction: row;
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  padding: 8px 0;
}
.fmp-ui-marquee__track {
  display: flex;
  flex-direction: row;
  flex-shrink: 0;
  align-items: center;
  min-width: 100%;
  animation: fmp-ui-marquee-slide 14s linear infinite both;
}
.fmp-ui-marquee__track--paused {
  animation-play-state: paused;
}
.fmp-ui-marquee__text {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  white-space: nowrap;
}
@keyframes fmp-ui-marquee-slide {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-100%, 0, 0); }
}
</style>
