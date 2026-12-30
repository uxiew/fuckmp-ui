<template fmp-mode="inline">
  <view class="fmp-ui-ol" :class="{ 'fmp-ui-ol--align-text': props.alignText }"><slot /></view>
</template>

<script setup lang="ts">
import type { OlProps } from './types'

const props = withDefaults(defineProps<OlProps>(), {
  alignText: false
})
</script>

<style scoped>
.fmp-ui-ol {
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
.fmp-ui-ol--align-text {
  padding-left: 0;
}
</style>
