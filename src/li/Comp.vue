<template fmp-mode="inline">
  <view class="fmp-ui-li">
    <text class="fmp-ui-li__marker">{{ props.marker }}</text>
    <view class="fmp-ui-li__body"><slot /></view>
  </view>
</template>

<script setup lang="ts">
import type { LiProps } from './types'

const props = withDefaults(defineProps<LiProps>(), {
  marker: '•'
})
</script>

<style scoped>
.fmp-ui-li {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  column-gap: 8px;
  box-sizing: border-box;
  width: 100%;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  line-height: 1.6;
}
.fmp-ui-li__marker {
  flex-shrink: 0;
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
  line-height: 1.6;
}
.fmp-ui-li__body {
  flex: 1;
  min-width: 0;
}
</style>
