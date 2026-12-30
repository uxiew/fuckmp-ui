<template fmp-mode="inline">
  <view
    class="fmp-ui-h5"
    :class="[
      'fmp-ui-h5--' + props.type,
      {
        'fmp-ui-h5--bar': props.prefix === 'bar',
        'fmp-ui-h5--align-text': props.prefix === 'bar' && props.alignText
      }
    ]"
  ><slot /></view>
</template>

<script setup lang="ts">
import type { H5Props } from './types'

const props = withDefaults(defineProps<H5Props>(), {
  type: 'default',
  prefix: '',
  alignText: false
})
</script>

<style scoped>
.fmp-ui-h5 {
  position: relative;
  display: block;
  box-sizing: border-box;
  margin-top: 8px;
  margin-bottom: 6px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
}
.fmp-ui-h5--bar {
  padding-left: 12px;
  border-left: 4px solid var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h5--align-text {
  margin-left: -16px;
}
.fmp-ui-h5--primary.fmp-ui-h5--bar {
  border-left-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-h5--info.fmp-ui-h5--bar {
  border-left-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-h5--success.fmp-ui-h5--bar {
  border-left-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-h5--warning.fmp-ui-h5--bar {
  border-left-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-h5--error.fmp-ui-h5--bar {
  border-left-color: var(--fmp-ui-error-color, #d03050);
}
</style>
