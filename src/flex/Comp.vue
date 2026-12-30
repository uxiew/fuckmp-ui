<template fmp-mode="inline">
  <view
    class="fmp-ui-flex"
    :class="{ 'fmp-ui-flex--vertical': props.vertical, 'fmp-ui-flex--reverse': props.reverse }"
    :style="{
      gap: props.size === 'small' ? '4px 8px' : props.size === 'medium' ? '8px 12px' : props.size === 'large' ? '12px 16px' : props.size + 'px',
      justifyContent: props.justify === 'start' ? 'flex-start' : props.justify === 'end' ? 'flex-end' : props.justify,
      alignItems: props.align || (props.vertical ? 'stretch' : 'flex-start'),
      flexWrap: !props.wrap || props.vertical ? 'nowrap' : 'wrap',
      flexDirection: props.vertical ? (props.reverse ? 'column-reverse' : 'column') : (props.reverse ? 'row-reverse' : 'row')
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { FlexProps } from './types'

const props = withDefaults(defineProps<FlexProps>(), {
  size: 'medium',
  vertical: false,
  reverse: false,
  justify: 'start',
  align: '',
  wrap: true
})
</script>

<style scoped>
.fmp-ui-flex {
  display: flex;
  box-sizing: border-box;
}
</style>
