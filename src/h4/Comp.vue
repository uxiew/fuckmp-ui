<template fmp-mode="inline">
  <view
    class="fmp-ui-h4"
    :class="[
      'fmp-ui-h4--' + props.type,
      {
        'fmp-ui-h4--bar': props.prefix === 'bar',
        'fmp-ui-h4--align-text': props.prefix === 'bar' && props.alignText
      }
    ]"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { H4Props } from './types'

const props = withDefaults(defineProps<H4Props>(), {
  type: 'default',
  prefix: '',
  alignText: false
})
</script>

<style scoped>
.fmp-ui-h4 {
  position: relative;
  display: block;
  box-sizing: border-box;
  margin-top: 10px;
  margin-bottom: 6px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
}
.fmp-ui-h4--bar {
  padding-left: 12px;
  border-left: 4px solid var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h4--align-text {
  margin-left: -16px;
}
.fmp-ui-h4--primary.fmp-ui-h4--bar {
  border-left-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h4--info.fmp-ui-h4--bar {
  border-left-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-h4--success.fmp-ui-h4--bar {
  border-left-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-h4--warning.fmp-ui-h4--bar {
  border-left-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-h4--error.fmp-ui-h4--bar {
  border-left-color: var(--fmp-ui-error-color, #d03050);
}
</style>
