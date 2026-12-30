<template fmp-mode="inline">
  <view
    class="fmp-ui-input-group-label"
    :style="{
      height: props.size === 'small' ? '28px' : props.size === 'large' ? '40px' : '34px',
      fontSize: props.size === 'small' ? '12px' : props.size === 'large' ? '15px' : '14px',
      border: props.bordered ? '1px solid rgb(224, 224, 230)' : '0px solid transparent'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { InputGroupLabelProps } from './types'

const props = withDefaults(defineProps<InputGroupLabelProps>(), {
  size: 'medium',
  bordered: true
})
</script>

<style scoped>
.fmp-ui-input-group-label {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
  padding: 0 12px;
  border-radius: 4px;
  background: rgb(250, 250, 252);
  color: rgb(82, 88, 96);
}
</style>
