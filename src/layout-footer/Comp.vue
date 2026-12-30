<template fmp-mode="inline">
  <view
    class="fmp-ui-layout-footer"
    :style="{
      background: props.inverted ? '#18181c' : 'rgb(250, 250, 252)',
      color: props.inverted ? 'rgba(255, 255, 255, 0.72)' : 'rgb(118, 124, 130)',
      borderTop: props.bordered ? (props.inverted ? '1px solid rgba(255, 255, 255, 0.14)' : '1px solid rgb(239, 239, 245)') : '0px solid transparent'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { LayoutFooterProps } from './types'

const props = withDefaults(defineProps<LayoutFooterProps>(), {
  bordered: false,
  inverted: false
})
</script>

<style scoped>
.fmp-ui-layout-footer {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: 10px 16px;
  font-size: 12px;
}
</style>
