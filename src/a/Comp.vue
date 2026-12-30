<template fmp-mode="inline">
  <navigator
    class="fmp-ui-a"
    :class="{ 'fmp-ui-a--underline': props.underline }"
    :url="props.href"
    :open-type="props.openType"
    hover-class="fmp-ui-a--pressed"
  ><slot /></navigator>
</template>

<script setup lang="ts">
import type { AProps } from './types'

const props = withDefaults(defineProps<AProps>(), {
  href: '',
  openType: 'navigate',
  underline: false
})
</script>

<style scoped>
.fmp-ui-a {
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 14px;
  line-height: 1.55;
  transition: opacity 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-a--underline {
  text-decoration: underline;
}
.fmp-ui-a--pressed {
  opacity: 0.72;
}
</style>
