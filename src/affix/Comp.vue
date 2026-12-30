<template fmp-mode="native">
  <view
    class="fmp-ui-affix"
    :class="[
      props.fixed ? 'fmp-ui-affix--fixed' : 'fmp-ui-affix--sticky',
      { 'fmp-ui-affix--bordered': props.bordered }
    ]"
    :style="affixStyle"
  >
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import type { AffixProps } from './types'

defineOptions({ name: 'NAffix' })

const props = withDefaults(defineProps<AffixProps>(), {
  top: 0,
  bottom: 0,
  position: 'top',
  fixed: false,
  zIndex: 900,
  background: '',
  bordered: false
})

const emit = defineEmits<{ change: [affixed: boolean] }>()

watch(
  () => props.fixed,
  val => {
    emit('change', !!val)
  }
)

const affixStyle = computed(() => {
  const z = Math.floor(props.zIndex || 900)
  const bg = props.background ? ` background: ${props.background};` : ''
  if (props.position === 'bottom') {
    const b = Math.max(0, Math.floor(props.bottom || 0))
    return `bottom: ${b}px; z-index: ${z};${bg}`
  }
  const t = Math.max(0, Math.floor(props.top || 0))
  return `top: ${t}px; z-index: ${z};${bg}`
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-affix {
  box-sizing: border-box;
  width: 100%;
  transition: box-shadow 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-affix--sticky {
  position: sticky;
}
.fmp-ui-affix--fixed {
  position: fixed;
  right: 0;
  left: 0;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
}
.fmp-ui-affix--bordered {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
</style>
