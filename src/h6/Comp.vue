<template fmp-mode="inline">
  <view
    class="fmp-ui-h6"
    :class="[
      'fmp-ui-h6--' + props.type,
      {
        'fmp-ui-h6--bar': props.prefix === 'bar',
        'fmp-ui-h6--align-text': props.prefix === 'bar' && props.alignText
      }
    ]"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { H6Props } from './types'

const props = withDefaults(defineProps<H6Props>(), {
  type: 'default',
  prefix: '',
  alignText: false
})
</script>

<style scoped>
.fmp-ui-h6 {
  position: relative;
  display: block;
  box-sizing: border-box;
  margin-top: 8px;
  margin-bottom: 4px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}
.fmp-ui-h6--bar {
  padding-left: 12px;
  border-left: 4px solid var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h6--align-text {
  margin-left: -16px;
}
.fmp-ui-h6--primary.fmp-ui-h6--bar {
  border-left-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h6--info.fmp-ui-h6--bar {
  border-left-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-h6--success.fmp-ui-h6--bar {
  border-left-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-h6--warning.fmp-ui-h6--bar {
  border-left-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-h6--error.fmp-ui-h6--bar {
  border-left-color: var(--fmp-ui-error-color, #d03050);
}
</style>
