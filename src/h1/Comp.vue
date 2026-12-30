<template fmp-mode="inline">
  <view
    class="fmp-ui-h1"
    :class="[
      'fmp-ui-h1--' + props.type,
      {
        'fmp-ui-h1--bar': props.prefix === 'bar',
        'fmp-ui-h1--align-text': props.prefix === 'bar' && props.alignText
      }
    ]"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { H1Props } from './types'

const props = withDefaults(defineProps<H1Props>(), {
  type: 'default',
  prefix: '',
  alignText: false
})
</script>

<style scoped>
.fmp-ui-h1 {
  position: relative;
  display: block;
  box-sizing: border-box;
  margin-top: 16px;
  margin-bottom: 10px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 28px;
  font-weight: 600;
  line-height: 1.35;
}
.fmp-ui-h1--bar {
  padding-left: 12px;
  border-left: 4px solid var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h1--align-text {
  margin-left: -16px;
}
.fmp-ui-h1--primary.fmp-ui-h1--bar {
  border-left-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h1--info.fmp-ui-h1--bar {
  border-left-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-h1--success.fmp-ui-h1--bar {
  border-left-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-h1--warning.fmp-ui-h1--bar {
  border-left-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-h1--error.fmp-ui-h1--bar {
  border-left-color: var(--fmp-ui-error-color, #d03050);
}
</style>
