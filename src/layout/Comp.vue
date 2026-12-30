<template fmp-mode="inline">
  <view
    class="fmp-ui-layout"
    :class="{ 'fmp-ui-layout--embedded': props.embedded }"
    :style="{
      flexDirection: props.hasSider ? (props.siderPlacement === 'right' ? 'row-reverse' : 'row') : 'column',
      background: props.embedded ? 'rgb(244, 244, 248)' : '#ffffff'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { LayoutProps } from './types'

const props = withDefaults(defineProps<LayoutProps>(), {
  hasSider: false,
  embedded: false,
  siderPlacement: 'left'
})
</script>

<style scoped>
.fmp-ui-layout {
  display: flex;
  box-sizing: border-box;
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
}
</style>
