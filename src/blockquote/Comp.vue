<template fmp-mode="inline">
  <view
    class="fmp-ui-blockquote"
    :class="{ 'fmp-ui-blockquote--align-text': props.alignText }"
    :style="{
      marginLeft: props.alignText ? '-16px' : '0px'
    }"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { BlockquoteProps } from './types'

const props = withDefaults(defineProps<BlockquoteProps>(), {
  alignText: false
})
</script>

<style scoped>
.fmp-ui-blockquote {
  display: block;
  box-sizing: border-box;
  margin-top: 8px;
  margin-bottom: 8px;
  padding-left: 12px;
  border-left: 4px solid rgb(224, 224, 230);
  color: rgb(82, 88, 96);
  font-size: 14px;
  line-height: 1.6;
}
</style>
