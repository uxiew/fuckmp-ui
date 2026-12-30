<template fmp-mode="native">
  <view
    class="fmp-ui-collapse-transition"
    :class="{ 'fmp-ui-collapse-transition--closed': !props.show }"
    :style="wrapStyle"
  >
    <view ref="innerRef" class="fmp-ui-collapse-transition__inner">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import type { CollapseTransitionProps } from './types'

defineOptions({ name: 'NCollapseTransition' })

const props = withDefaults(defineProps<CollapseTransitionProps>(), {
  show: true,
  duration: 240
})

const innerRef = useTemplateRef('innerRef')
const measuredHeight = ref(0)

function measureContent() {
  const handle = innerRef.value as unknown as {
    boundingClientRect?: (cb: (rect: { height?: number } | null) => void) => { exec?: () => void }
  } | null
  if (handle && typeof handle.boundingClientRect === 'function') {
    const req = handle.boundingClientRect(rect => {
      if (rect && typeof rect.height === 'number' && rect.height > 0) {
        measuredHeight.value = Math.ceil(rect.height)
      }
    })
    if (req && typeof req.exec === 'function') {
      req.exec()
    }
  }
}

onMounted(() => {
  measureContent()
})

watch(
  () => props.show,
  next => {
    if (next) {
      measureContent()
    }
  }
)

const wrapStyle = computed(() => {
  const dur = Math.max(80, Math.floor(props.duration || 240))
  if (!props.show) {
    return `max-height: 0px; opacity: 0; transition-duration: ${dur}ms;`
  }
  const maxH = measuredHeight.value > 0 ? `${measuredHeight.value + 24}px` : '640px'
  return `max-height: ${maxH}; opacity: 1; transition-duration: ${dur}ms;`
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-collapse-transition {
  overflow: hidden;
  width: 100%;
  transition-property: max-height, opacity;
  transition-timing-function: var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-collapse-transition__inner {
  width: 100%;
}
</style>
