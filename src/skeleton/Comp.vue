<template fmp-mode="native">
  <view class="fmp-ui-skeleton" :class="{ 'fmp-ui-skeleton--text-stack': props.text && repeatCount > 1 }">
    <view v-for="idx in repeatCount" :key="idx" class="fmp-ui-skeleton__block"
      :class="[
        'fmp-ui-skeleton__block--' + props.size,
        {
          'fmp-ui-skeleton__block--text': props.text,
          'fmp-ui-skeleton__block--animated': props.animated,
          'fmp-ui-skeleton__block--round': props.round,
          'fmp-ui-skeleton__block--circle': props.circle,
          'fmp-ui-skeleton__block--rounded': !props.sharp && !props.round && !props.circle
        }
      ]"
      :style="blockStyle" />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SkeletonProps } from './types'

defineOptions({ name: 'NSkeleton' })

const props = withDefaults(defineProps<SkeletonProps>(), {
  text: false,
  repeat: 1,
  animated: true,
  round: false,
  circle: false,
  sharp: true,
  size: 'medium',
  width: '',
  height: ''
})

const repeatCount = computed(() => (props.repeat > 1 ? Math.floor(props.repeat) : 1))

const blockStyle = computed(() => {
  let css = ''
  if (props.width) css += 'width: ' + props.width + ';'
  if (props.height) {
    css += (css ? ' ' : '') + 'height: ' + props.height + ';'
    if (props.circle && !props.width) css += ' width: ' + props.height + ';'
  } else if (props.circle && props.width) {
    css += ' height: ' + props.width + ';'
  }
  return css
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-skeleton {
  display: flex;
  flex-direction: column;
  width: 100%;
}
.fmp-ui-skeleton--text-stack {
  row-gap: 8px;
}
.fmp-ui-skeleton__block {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  border-radius: 0;
  background: var(--fmp-ui-skeleton-color, rgb(238, 238, 242));
}
.fmp-ui-skeleton__block--small { height: 28px; }
.fmp-ui-skeleton__block--large { height: 40px; }
.fmp-ui-skeleton__block--text {
  height: 14px;
  border-radius: var(--fmp-ui-radius, 3px);
}
.fmp-ui-skeleton__block--rounded {
  border-radius: var(--fmp-ui-radius, 3px);
}
.fmp-ui-skeleton__block--round {
  border-radius: 999px;
}
.fmp-ui-skeleton__block--circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
}
.fmp-ui-skeleton__block--circle.fmp-ui-skeleton__block--small {
  width: 28px;
  height: 28px;
}
.fmp-ui-skeleton__block--circle.fmp-ui-skeleton__block--large {
  width: 40px;
  height: 40px;
}
.fmp-ui-skeleton__block--animated {
  animation: fmp-ui-skeleton-pulse 1.6s ease-in-out infinite;
}
@keyframes fmp-ui-skeleton-pulse {
  0% { opacity: 1; }
  50% { opacity: 0.45; }
  100% { opacity: 1; }
}
</style>
