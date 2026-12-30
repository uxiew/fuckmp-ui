<template fmp-mode="inline">
  <view
    class="fmp-ui-grid"
    :class="{ 'fmp-ui-grid--collapsed': props.collapsed }"
    :style="{
      rowGap: props.yGap + 'px',
      marginLeft: props.xGap > 0 ? -(props.xGap / 2) + 'px' : '0px',
      marginRight: props.xGap > 0 ? -(props.xGap / 2) + 'px' : '0px'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { GridProps } from './types'

const props = withDefaults(defineProps<GridProps>(), {
  cols: 24,
  xGap: 0,
  yGap: 0,
  collapsed: false
})
</script>

<style scoped>
.fmp-ui-grid {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  box-sizing: border-box;
}
</style>
