<template fmp-mode="inline">
  <view
    class="fmp-ui-button-group"
    :class="{ 'fmp-ui-button-group--vertical': props.vertical }"
    :style="{
      flexDirection: props.vertical ? 'column' : 'row',
      gap: props.size === 'tiny' ? '2px' : '4px'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { ButtonGroupProps } from './types'

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  vertical: false,
  size: 'medium'
})
</script>

<style scoped>
.fmp-ui-button-group {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  box-sizing: border-box;
}
</style>
