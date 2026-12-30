<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <text class="fmp-ui-number-animation">{{ formattedValue }}</text>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { NumberAnimationProps } from './types'

defineOptions({ name: 'NNumberAnimation' })

const props = withDefaults(defineProps<NumberAnimationProps>(), {
  from: 0,
  to: 0,
  duration: 1200,
  precision: 0,
  showSeparator: false,
  active: true,
  localeSeparator: ','
})

const emit = defineEmits<{ finish: [] }>()

const displayNumber = ref(0)
const runSeq = ref(0)

function easeOutQuint(t: number): number {
  const inv = 1 - t
  return 1 - inv * inv * inv * inv * inv
}

const formattedValue = computed(() => {
  const rawNum = displayNumber.value
  const prec = Math.min(10, Math.max(0, Math.floor(props.precision || 0)))
  const safe = typeof rawNum === 'number' && rawNum === rawNum ? rawNum : 0
  const fixed = safe.toFixed(prec)
  if (!props.showSeparator) return fixed
  const parts = fixed.split('.')
  const intPart = parts[0] || '0'
  const decPart = parts[1]
  const negative = intPart.startsWith('-')
  const digits = negative ? intPart.slice(1) : intPart
  const sep = props.localeSeparator || ','
  let grouped = ''
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 === 0) grouped += sep
    grouped += digits[i]
  }
  const signed = negative ? `-${grouped}` : grouped
  return decPart !== undefined ? `${signed}.${decPart}` : signed
})

function play() {
  const seq = runSeq.value + 1
  runSeq.value = seq
  const startVal = Number(props.from) || 0
  const endVal = Number(props.to) || 0
  const totalMs = Math.max(0, Number(props.duration) || 0)

  if (totalMs === 0 || startVal === endVal || typeof setTimeout !== 'function') {
    displayNumber.value = endVal
    emit('finish')
    return
  }

  displayNumber.value = startVal
  const startedAt = Date.now()

  const step = () => {
    if (runSeq.value !== seq) return
    const elapsed = Date.now() - startedAt
    const progress = Math.min(1, elapsed / totalMs)
    displayNumber.value = startVal + (endVal - startVal) * easeOutQuint(progress)
    if (progress < 1) {
      setTimeout(step, 24)
    } else {
      displayNumber.value = endVal
      emit('finish')
    }
  }

  setTimeout(step, 24)
}

watch(
  () => [props.from, props.to, props.active] as const,
  ([, nextTo, nextActive]) => {
    if (nextActive) {
      play()
    } else {
      runSeq.value = runSeq.value + 1
      displayNumber.value = Number(nextTo) || 0
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  runSeq.value = runSeq.value + 1
})

defineExpose({ play })
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-number-animation {
  font-variant-numeric: tabular-nums;
}
</style>
