<template fmp-mode="native">
  <view class="fmp-ui-list" :class="{ 'fmp-ui-list--bordered': props.bordered }">
    <view class="fmp-ui-list__header">
      <slot name="header" />
    </view>
    <view class="fmp-ui-list__items">
      <slot />
    </view>
    <view class="fmp-ui-list__footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { ListProps } from './types'

defineOptions({ name: 'NList' })

const props = withDefaults(defineProps<ListProps>(), {
  bordered: false,
  hoverable: false,
  clickable: false,
  showDivider: true
})

provide('fmp-ui-list', {
  hoverable: computed(() => Boolean(props.hoverable)),
  clickable: computed(() => Boolean(props.clickable)),
  showDivider: computed(() => props.showDivider !== false)
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-list {
  box-sizing: border-box;
  width: 100%;
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-list--bordered {
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  overflow: hidden;
}
.fmp-ui-list__header:empty,
.fmp-ui-list__footer:empty {
  display: none;
}
.fmp-ui-list__header {
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 600;
  color: rgb(118, 124, 130);
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-list__footer {
  padding: 10px 14px;
  font-size: 12px;
  color: rgb(118, 124, 130);
  background: rgb(250, 250, 252);
}
</style>
