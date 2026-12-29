<template fmp-mode="native">
  <view class="fmp-ui-steps" :class="[
    'fmp-ui-steps--' + (props.size || 'medium'),
    { 'fmp-ui-steps--vertical': props.vertical }
  ]">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import type { StepsContext, StepsProps } from './types'

defineOptions({ name: 'NSteps' })

const props = withDefaults(defineProps<StepsProps>(), {
  status: 'process',
  vertical: false,
  size: 'medium'
})

const current = defineModel<number>('current', { default: 1 })
const emit = defineEmits<{ change: [index: number] }>()

function selectStep(index: number) {
  if (index < 1 || index === current.value) return
  current.value = index
  emit('change', index)
}

provide<StepsContext>('fmp-ui-steps', {
  current,
  status: toRef(props, 'status', 'process'),
  vertical: toRef(props, 'vertical', false),
  size: toRef(props, 'size', 'medium'),
  selectStep
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-steps {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-steps--vertical {
  flex-direction: column;
}
</style>
