<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <text class="fmp-ui-time">{{ formatted }}</text>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TimeProps } from './types'

defineOptions({ name: 'NTime' })

const props = withDefaults(defineProps<TimeProps>(), {
  time: 0,
  to: 0,
  type: 'datetime',
  format: '',
  unix: false,
  utcOffset: 8
})

const formatted = ref('')

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`
}

function toTimestampMs(raw: number | string | undefined, isUnix: boolean): number {
  if (typeof raw === 'number' && raw > 0) {
    return isUnix ? raw * 1000 : raw
  }
  if (typeof raw === 'string' && raw.trim()) {
    const asNum = +raw
    if (asNum === asNum && asNum > 0) {
      return isUnix ? asNum * 1000 : asNum
    }
    const parsed = Date.parse(raw.replace(/-/g, '/'))
    if (parsed === parsed) return parsed
  }
  return 1798588800000
}

function civilFromDays(zInput: number): { y: number; m: number; d: number } {
  const z = zInput + 719468
  const era = Math.floor((z >= 0 ? z : z - 146096) / 146097)
  const doe = z - era * 146097
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365)
  let y = yoe + era * 400
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100))
  const mp = Math.floor((5 * doy + 2) / 153)
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1
  const m = mp + (mp < 10 ? 3 : -9)
  if (m <= 2) y += 1
  return { y, m, d }
}

function formatAbsolute(tsMs: number, offsetHours: number, pattern: string): string {
  const shifted = tsMs + offsetHours * 3600000
  const days = Math.floor(shifted / 86400000)
  const remMs = shifted - days * 86400000
  const { y, m, d } = civilFromDays(days)
  const hh = Math.floor(remMs / 3600000)
  const mm = Math.floor((remMs % 3600000) / 60000)
  const ss = Math.floor((remMs % 60000) / 1000)
  return pattern
    .replace('yyyy', `${y}`)
    .replace('MM', pad2(m))
    .replace('dd', pad2(d))
    .replace('HH', pad2(hh))
    .replace('mm', pad2(mm))
    .replace('ss', pad2(ss))
}

function formatRelative(targetMs: number, baseMs: number): string {
  const diffSec = Math.floor((baseMs - targetMs) / 1000)
  const abs = Math.abs(diffSec)
  const suffix = diffSec >= 0 ? '前' : '后'
  if (abs < 45) return diffSec >= 0 ? '刚刚' : '即将'
  if (abs < 3600) return `${Math.floor(abs / 60)} 分钟${suffix}`
  if (abs < 86400) return `${Math.floor(abs / 3600)} 小时${suffix}`
  if (abs < 2592000) return `${Math.floor(abs / 86400)} 天${suffix}`
  if (abs < 31536000) return `${Math.floor(abs / 2592000)} 个月${suffix}`
  return `${Math.floor(abs / 31536000)} 年${suffix}`
}

watch(
  () => [props.time, props.to, props.type, props.format, props.unix, props.utcOffset],
  () => {
    const ts = toTimestampMs(props.time, !!props.unix)
    const offset = props.utcOffset === undefined ? 8 : +props.utcOffset || 0
    if (props.type === 'relative') {
      const base = props.to ? toTimestampMs(props.to, !!props.unix) : Date.now()
      formatted.value = formatRelative(ts, base)
      return
    }
    const tpl =
      props.format ||
      (props.type === 'date' ? 'yyyy-MM-dd' : 'yyyy-MM-dd HH:mm:ss')
    formatted.value = formatAbsolute(ts, offset, tpl)
  },
  { immediate: true }
)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-time {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}
</style>
