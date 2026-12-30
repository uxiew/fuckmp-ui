<template fmp-mode="inline">
  <view
    class="fmp-ui-gi"
    :class="{ 'fmp-ui-gi--suffix': props.suffix }"
    :style="{
      display: props.span <= 0 ? 'none' : 'block',
      width: (((props.span > (props.cols > 0 ? props.cols : 24) ? (props.cols > 0 ? props.cols : 24) : props.span) / (props.cols > 0 ? props.cols : 24)) * 100) + '%',
      marginLeft: props.suffix ? 'auto' : (props.offset > 0 ? (((props.offset > (props.cols > 0 ? props.cols : 24) ? (props.cols > 0 ? props.cols : 24) : props.offset) / (props.cols > 0 ? props.cols : 24)) * 100) + '%' : '0px'),
      paddingLeft: props.xGap > 0 ? (props.xGap / 2) + 'px' : '0px',
      paddingRight: props.xGap > 0 ? (props.xGap / 2) + 'px' : '0px'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { GiProps } from './types'

const props = withDefaults(defineProps<GiProps>(), {
  span: 1,
  cols: 24,
  offset: 0,
  xGap: 0,
  suffix: false
})
</script>

<style scoped>
.fmp-ui-gi {
  box-sizing: border-box;
  min-width: 0;
}
</style>
