<template fmp-mode="native">
  <view class="fmp-ui-badge">
    <slot />
    <view v-if="hasPayload" class="fmp-ui-badge__sup" :class="[
      'fmp-ui-badge__sup--' + props.type,
      {
        'fmp-ui-badge__sup--dot': props.dot,
        'fmp-ui-badge__sup--hidden': !visible
      }
    ]">
      <view v-if="props.processing && visible" class="fmp-ui-badge__wave" />
      <text v-if="!props.dot" class="fmp-ui-badge__text">{{ display }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BadgeProps } from './types'

defineOptions({ name: 'NBadge' })

const props = withDefaults(defineProps<BadgeProps>(), {
  value: '',
  max: 99,
  dot: false,
  processing: false,
  show: true,
  showZero: false,
  type: 'error'
})
const numeric = computed(() => (typeof props.value === 'number' ? props.value : Number(props.value)))
const display = computed(() => {
  if (
    typeof props.value === 'number' ||
    (props.value !== '' && !Number.isNaN(numeric.value) && String(numeric.value) === String(props.value))
  ) {
    return numeric.value > props.max ? props.max + '+' : String(numeric.value)
  }
  return String(props.value)
})
const hasPayload = computed(() => {
  if (props.dot) return true
  if (props.value === '' || props.value == null) return false
  if ((props.value === 0 || props.value === '0') && !props.showZero) return false
  return true
})
const visible = computed(() => Boolean(props.show) && hasPayload.value)
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-badge { position: relative; display: inline-flex; }
.fmp-ui-badge__sup {
  --fmp-ui-badge-wave-color: var(--fmp-ui-error-color, #d03050);
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(50%, -50%) scale(1);
  opacity: 1;
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 9px;
  background: var(--fmp-ui-error-color, #d03050);
  box-sizing: border-box;
  transition:
    transform 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-badge__sup--hidden {
  transform: translate(50%, -50%) scale(0);
  opacity: 0;
}
.fmp-ui-badge__sup--dot { min-width: 8px; width: 8px; height: 8px; padding: 0; border-radius: 50%; }
.fmp-ui-badge__sup--success {
  --fmp-ui-badge-wave-color: var(--fmp-ui-success-color, #18a058);
  background: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-badge__sup--info {
  --fmp-ui-badge-wave-color: var(--fmp-ui-info-color, #2080f0);
  background: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-badge__sup--warning {
  --fmp-ui-badge-wave-color: var(--fmp-ui-warning-color, #f0a020);
  background: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-badge__sup--default {
  --fmp-ui-badge-wave-color: rgb(118, 124, 130);
  background: rgb(118, 124, 130);
}
.fmp-ui-badge__wave {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: inherit;
  animation: fmp-ui-badge-wave 1.8s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) infinite;
}
@keyframes fmp-ui-badge-wave {
  0% { opacity: 0.65; box-shadow: 0 0 0.5px 0 var(--fmp-ui-badge-wave-color, #d03050); }
  75% { opacity: 0; box-shadow: 0 0 0.5px 5px var(--fmp-ui-badge-wave-color, #d03050); }
  100% { opacity: 0; box-shadow: 0 0 0.5px 5px var(--fmp-ui-badge-wave-color, #d03050); }
}
.fmp-ui-badge__text { display: block; color: #fff; font-size: 12px; line-height: 18px; text-align: center; }
</style>
