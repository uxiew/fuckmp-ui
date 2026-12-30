<template fmp-mode="native">
  <text class="fmp-ui-highlight"><text
      v-for="seg in segments"
      :key="seg.rowKey"
      :class="{ 'fmp-ui-highlight__hit': seg.matched }"
      :style="seg.matched ? hitStyle : ''"
    >{{ seg.content }}</text></text>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { HighlightProps } from './types'

interface HighlightSegment {
  rowKey: string
  content: string
  matched: boolean
}

defineOptions({ name: 'NHighlight' })

const props = withDefaults(defineProps<HighlightProps>(), {
  text: '',
  patterns: () => [],
  caseSensitive: false,
  highlightBackground: 'rgba(24, 160, 88, 0.18)',
  highlightColor: '#18a058'
})

const segments = ref<HighlightSegment[]>([])

const hitStyle = computed(() => {
  const bg = props.highlightBackground || 'rgba(24, 160, 88, 0.18)'
  const fg = props.highlightColor || '#18a058'
  return `background: ${bg}; color: ${fg};`
})

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

watch(
  () => [props.text, props.patterns, props.caseSensitive],
  () => {
    const raw = props.text || ''
    const pats = (Array.isArray(props.patterns) ? props.patterns : [])
      .filter(p => typeof p === 'string' && p.length > 0)
      .sort((a, b) => b.length - a.length)
    if (!raw || pats.length === 0) {
      segments.value = [{ rowKey: 'plain-0', content: raw, matched: false }]
      return
    }
    const union = pats.map(escapeRegExp).join('|')
    const flags = props.caseSensitive ? 'g' : 'gi'
    const re = new RegExp(`(${union})`, flags)
    const parts = raw.split(re)
    const checkRe = new RegExp(`^(?:${union})$`, props.caseSensitive ? '' : 'i')
    const next: HighlightSegment[] = []
    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i] ?? ''
      if (!part) continue
      next.push({
        rowKey: `seg-${i}`,
        content: part,
        matched: checkRe.test(part)
      })
    }
    segments.value = next.length > 0 ? next : [{ rowKey: 'empty', content: '', matched: false }]
  },
  { immediate: true }
)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline;
}
.fmp-ui-highlight {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  line-height: 1.6;
}
.fmp-ui-highlight__hit {
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 600;
}
</style>
