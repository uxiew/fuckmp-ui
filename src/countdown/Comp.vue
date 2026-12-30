<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <text class="fmp-ui-countdown">{{ display }}</text>
</template>

<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import type { CountdownProps } from './types'

defineOptions({ name: 'NCountdown' })

const props = withDefaults(defineProps<CountdownProps>(), {
  duration: 60000,
  active: true,
  precision: 0,
  showDays: false
})

const emit = defineEmits<{ finish: [] }>()

const remainMs = ref(0)
const display = ref('00:00:00')
const timerSeq = ref(0)

function pad2(num: number): string {
  return num < 10 ? `0${num}` : `${num}`
}

function formatMs(ms: number): string {
  const safe = ms < 0 ? 0 : ms
  const totalSec = Math.floor(safe / 1000)
  const days = props.showDays ? Math.floor(totalSec / 86400) : 0
  const remAfterDays = props.showDays ? totalSec % 86400 : totalSec
  const hours = Math.floor(remAfterDays / 3600)
  const minutes = Math.floor((remAfterDays % 3600) / 60)
  const seconds = remAfterDays % 60
  const base = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`
  const prefix = props.showDays && days > 0 ? `${days}天 ` : ''
  const prec = props.precision || 0
  if (prec <= 0) return `${prefix}${base}`
  const millis = Math.floor(safe % 1000)
  const msPadded = millis < 10 ? `00${millis}` : millis < 100 ? `0${millis}` : `${millis}`
  return `${prefix}${base}.${msPadded.slice(0, prec)}`
}

function scheduleTick(seq: number, endAt: number) {
  if (typeof setTimeout !== 'function') return
  const step = (props.precision || 0) > 0 ? 80 : 250
  setTimeout(() => {
    if (timerSeq.value !== seq || !props.active) return
    const left = Math.max(0, endAt - Date.now())
    remainMs.value = left
    display.value = formatMs(left)
    if (left <= 0) {
      emit('finish')
      return
    }
    scheduleTick(seq, endAt)
  }, step)
}

function startOrPause(resetToFull: boolean) {
  const seq = timerSeq.value + 1
  timerSeq.value = seq
  if (resetToFull) {
    const init = Math.max(0, Math.floor(props.duration || 0))
    remainMs.value = init
    display.value = formatMs(init)
  } else {
    display.value = formatMs(remainMs.value)
  }
  if (props.active && remainMs.value > 0) {
    scheduleTick(seq, Date.now() + remainMs.value)
  }
}

watch(
  () => props.duration,
  () => {
    startOrPause(true)
  },
  { immediate: true }
)

watch(
  () => [props.active, props.precision, props.showDays],
  () => {
    startOrPause(false)
  }
)

function reset() {
  startOrPause(true)
}

onUnmounted(() => {
  timerSeq.value = timerSeq.value + 1
})

defineExpose({ reset })
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-countdown {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.35;
}
</style>
