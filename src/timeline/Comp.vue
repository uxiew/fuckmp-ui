<template fmp-mode="native">
  <view
    class="fmp-ui-timeline"
    :class="[
      'fmp-ui-timeline--' + (props.size || 'medium'),
      { 'fmp-ui-timeline--horizontal': props.horizontal }
    ]"
  >
    <slot />
  </view>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import type { TimelineContext, TimelineProps } from './types'

defineOptions({ name: 'NTimeline' })

const props = withDefaults(defineProps<TimelineProps>(), {
  horizontal: false,
  size: 'medium',
  iconSize: 0
})

provide<TimelineContext>('fmp-ui-timeline', {
  horizontal: toRef(props, 'horizontal', false),
  size: toRef(props, 'size', 'medium'),
  iconSize: toRef(props, 'iconSize', 0)
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-timeline {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-timeline--horizontal {
  flex-direction: row;
  align-items: flex-start;
}
</style>
