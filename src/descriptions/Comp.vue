<template fmp-mode="native">
  <view
    class="fmp-ui-descriptions"
    :class="[
      'fmp-ui-descriptions--' + (props.size || 'medium'),
      { 'fmp-ui-descriptions--bordered': props.bordered }
    ]"
  >
    <view v-if="props.title" class="fmp-ui-descriptions__header">
      <text class="fmp-ui-descriptions__title">{{ props.title }}</text>
      <slot name="header" />
    </view>
    <view class="fmp-ui-descriptions__body">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import type { DescriptionsContext, DescriptionsProps } from './types'

defineOptions({ name: 'NDescriptions' })

const props = withDefaults(defineProps<DescriptionsProps>(), {
  title: '',
  column: 2,
  bordered: false,
  labelPlacement: 'top',
  labelAlign: 'left',
  size: 'medium',
  separator: ':'
})

provide<DescriptionsContext>('fmp-ui-descriptions', {
  column: toRef(props, 'column', 2),
  bordered: toRef(props, 'bordered', false),
  labelPlacement: toRef(props, 'labelPlacement', 'top'),
  labelAlign: toRef(props, 'labelAlign', 'left'),
  size: toRef(props, 'size', 'medium'),
  separator: toRef(props, 'separator', ':')
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-descriptions {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-descriptions__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.fmp-ui-descriptions__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}
.fmp-ui-descriptions__body {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-descriptions--bordered .fmp-ui-descriptions__body {
  overflow: hidden;
  border-top: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-left: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
}
</style>
