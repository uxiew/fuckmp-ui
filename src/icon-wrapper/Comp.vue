<template fmp-mode="native" fmp-host-style="display: flex; align-items: center;">
  <view class="fmp-ui-icon-wrapper" :style="wrapperStyle">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IconWrapperProps } from './types'

defineOptions({ name: 'NIconWrapper' })

const props = withDefaults(defineProps<IconWrapperProps>(), {
  size: 28,
  borderRadius: 6,
  color: '#18a058',
  iconColor: '#ffffff'
})

const wrapperStyle = computed(() => {
  const sz = Math.max(12, Math.floor(Number(props.size) || 28))
  const br = Math.max(0, Math.floor(Number(props.borderRadius) || 0))
  const bg = props.color || 'var(--fmp-ui-primary-color, #18a058)'
  const fg = props.iconColor || '#ffffff'
  return `width: ${sz}px; height: ${sz}px; border-radius: ${br}px; background: ${bg}; color: ${fg};`
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
  align-items: center;
}
.fmp-ui-icon-wrapper {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  transition:
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
</style>
