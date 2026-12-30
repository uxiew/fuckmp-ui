<template fmp-mode="inline">
  <view
    class="fmp-ui-layout-content"
    :style="{
      background: props.embedded ? 'rgb(244, 244, 248)' : 'transparent'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { LayoutContentProps } from './types'

const props = withDefaults(defineProps<LayoutContentProps>(), {
  embedded: false
})
</script>

<style scoped>
.fmp-ui-layout-content {
  display: block;
  flex: 1;
  box-sizing: border-box;
  min-width: 0;
  padding: 14px 16px;
}
</style>
