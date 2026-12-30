<template fmp-mode="inline">
  <view
    class="fmp-ui-layout-header"
    :style="{
      background: props.inverted ? '#18181c' : '#ffffff',
      color: props.inverted ? 'rgba(255, 255, 255, 0.9)' : 'rgb(31, 34, 37)',
      borderBottom: props.bordered ? (props.inverted ? '1px solid rgba(255, 255, 255, 0.14)' : '1px solid rgb(239, 239, 245)') : '0px solid transparent'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { LayoutHeaderProps } from './types'

const props = withDefaults(defineProps<LayoutHeaderProps>(), {
  bordered: false,
  inverted: false
})
</script>

<style scoped>
.fmp-ui-layout-header {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: 12px 16px;
}
</style>
