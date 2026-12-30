<template fmp-mode="inline">
  <view class="fmp-ui-p" :class="'fmp-ui-p--depth-' + props.depth"><slot /></view>
</template>

<script setup lang="ts">
import type { PProps } from './types'

const props = withDefaults(defineProps<PProps>(), {
  depth: 1
})
</script>

<style scoped>
.fmp-ui-p {
  display: block;
  box-sizing: border-box;
  margin-top: 0;
  margin-bottom: 12px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  line-height: 1.65;
}
.fmp-ui-p--depth-2 {
  color: rgb(82, 88, 96);
}
.fmp-ui-p--depth-3 {
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
}
</style>
