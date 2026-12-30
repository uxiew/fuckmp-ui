<template fmp-mode="inline">
  <view
    class="fmp-ui-h3"
    :class="[
      'fmp-ui-h3--' + props.type,
      {
        'fmp-ui-h3--bar': props.prefix === 'bar',
        'fmp-ui-h3--align-text': props.prefix === 'bar' && props.alignText
      }
    ]"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { H3Props } from './types'

const props = withDefaults(defineProps<H3Props>(), {
  type: 'default',
  prefix: '',
  alignText: false
})
</script>

<style scoped>
.fmp-ui-h3 {
  position: relative;
  display: block;
  box-sizing: border-box;
  margin-top: 12px;
  margin-bottom: 8px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 18px;
  font-weight: 600;
  line-height: 1.45;
}
.fmp-ui-h3--bar {
  padding-left: 12px;
  border-left: 4px solid var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h3--align-text {
  margin-left: -16px;
}
.fmp-ui-h3--primary.fmp-ui-h3--bar {
  border-left-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h3--info.fmp-ui-h3--bar {
  border-left-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-h3--success.fmp-ui-h3--bar {
  border-left-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-h3--warning.fmp-ui-h3--bar {
  border-left-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-h3--error.fmp-ui-h3--bar {
  border-left-color: var(--fmp-ui-error-color, #d03050);
}
</style>
