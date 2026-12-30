<template fmp-mode="inline">
  <view
    class="fmp-ui-h2"
    :class="[
      'fmp-ui-h2--' + props.type,
      {
        'fmp-ui-h2--bar': props.prefix === 'bar',
        'fmp-ui-h2--align-text': props.prefix === 'bar' && props.alignText
      }
    ]"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { H2Props } from './types'

const props = withDefaults(defineProps<H2Props>(), {
  type: 'default',
  prefix: '',
  alignText: false
})
</script>

<style scoped>
.fmp-ui-h2 {
  position: relative;
  display: block;
  box-sizing: border-box;
  margin-top: 14px;
  margin-bottom: 8px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 22px;
  font-weight: 600;
  line-height: 1.4;
}
.fmp-ui-h2--bar {
  padding-left: 12px;
  border-left: 4px solid var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h2--align-text {
  margin-left: -16px;
}
.fmp-ui-h2--primary.fmp-ui-h2--bar {
  border-left-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h2--info.fmp-ui-h2--bar {
  border-left-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-h2--success.fmp-ui-h2--bar {
  border-left-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-h2--warning.fmp-ui-h2--bar {
  border-left-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-h2--error.fmp-ui-h2--bar {
  border-left-color: var(--fmp-ui-error-color, #d03050);
}
</style>
