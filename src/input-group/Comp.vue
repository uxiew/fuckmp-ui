<template fmp-mode="inline">
  <view
    class="fmp-ui-input-group"
    :style="{
      flexDirection: props.vertical ? 'column' : 'row'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { InputGroupProps } from './types'

const props = withDefaults(defineProps<InputGroupProps>(), {
  vertical: false
})
</script>

<style scoped>
.fmp-ui-input-group {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  box-sizing: border-box;
  width: 100%;
  gap: 6px;
}
</style>
