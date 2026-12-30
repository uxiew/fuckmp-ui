<template fmp-mode="inline">
  <view class="fmp-ui-hr" :class="{ 'fmp-ui-hr--dashed': props.dashed }" />
</template>

<script setup lang="ts">
import type { HrProps } from './types'

const props = withDefaults(defineProps<HrProps>(), {
  dashed: false
})
</script>

<style scoped>
.fmp-ui-hr {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 0;
  margin: 16px 0;
  border-top: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-hr--dashed {
  border-top-style: dashed;
}
</style>
