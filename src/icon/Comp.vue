<template fmp-mode="native" fmp-host-style="display: flex; align-items: center;">
  <view
    class="fmp-ui-icon"
    :class="['fmp-ui-icon--depth-' + resolvedDepth, { 'fmp-ui-icon--spin': props.spin }]"
    :style="iconBoxStyle"
  >
    <image
      v-if="props.src"
      class="fmp-ui-icon__img"
      :src="props.src"
      mode="aspectFit"
    />
    <text v-else-if="glyphText" class="fmp-ui-icon__glyph">{{ glyphText }}</text>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IconProps } from './types'

defineOptions({ name: 'NIcon' })

const props = withDefaults(defineProps<IconProps>(), {
  name: '',
  src: '',
  size: 20,
  color: '',
  depth: 1,
  rotate: 0,
  spin: false
})

const resolvedDepth = computed(() => {
  const d = Math.floor(Number(props.depth) || 1)
  return d < 1 ? 1 : d > 5 ? 5 : d
})

const glyphText = computed(() => {
  switch (props.name) {
    case 'check':
      return '✓'
    case 'close':
      return '✕'
    case 'add':
      return '＋'
    case 'remove':
      return '－'
    case 'search':
      return '⌕'
    case 'star':
      return '★'
    case 'info':
      return 'ℹ'
    case 'warning':
      return '⚠'
    case 'error':
      return '✕'
    case 'arrow-up':
      return '↑'
    case 'arrow-down':
      return '↓'
    case 'arrow-left':
      return '←'
    case 'arrow-right':
      return '→'
    case 'chevron-right':
      return '›'
    case 'chevron-down':
      return '⌄'
    case 'refresh':
      return '↻'
    case 'heart':
      return '♥'
    case 'settings':
      return '⚙'
    default:
      return props.name || ''
  }
})

const iconBoxStyle = computed(() => {
  const rawS = props.size
  const sz = rawS === undefined || rawS === '' ? '20px' : typeof rawS === 'number' ? `${rawS}px` : rawS
  const parts = [`width: ${sz}`, `height: ${sz}`, `font-size: ${sz}`]
  if (props.color) {
    parts.push(`color: ${props.color}`)
  }
  const rot = Number(props.rotate) || 0
  if (rot !== 0 && !props.spin) {
    parts.push(`transform: rotate(${rot}deg)`)
  }
  return parts.join('; ') + ';'
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
  align-items: center;
}
.fmp-ui-icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  line-height: 1;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  transition:
    color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-icon--depth-2 {
  opacity: 0.82;
}
.fmp-ui-icon--depth-3 {
  opacity: 0.62;
}
.fmp-ui-icon--depth-4 {
  opacity: 0.42;
}
.fmp-ui-icon--depth-5 {
  opacity: 0.28;
}
.fmp-ui-icon--spin {
  animation: fmpIconSpin 1s linear infinite both;
}
.fmp-ui-icon__img {
  width: 100%;
  height: 100%;
}
.fmp-ui-icon__glyph {
  line-height: 1;
}
@keyframes fmpIconSpin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
