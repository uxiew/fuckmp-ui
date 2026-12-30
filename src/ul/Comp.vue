<template fmp-mode="inline">
  <view class="fmp-ui-ul" :class="{ 'fmp-ui-ul--align-text': props.alignText }"><slot /></view>
</template>

<script setup lang="ts">
import type { UlProps } from './types'

const props = withDefaults(defineProps<UlProps>(), {
  alignText: false
})
</script>

<style scoped>
.fmp-ui-ul {
  display: flex;
  flex-direction: column;
  row-gap: 6px;
  box-sizing: border-box;
  margin: 8px 0 12px;
  padding-left: 16px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  line-height: 1.6;
}
.fmp-ui-ul--align-text {
  padding-left: 0;
}
</style>
