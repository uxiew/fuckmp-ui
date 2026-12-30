<template
  fmp-mode="native"
  :fmp-host-style="`box-sizing: border-box; width: ${((props.span > (props.cols > 0 ? props.cols : 2) ? (props.cols > 0 ? props.cols : 2) : (props.span < 1 ? 1 : props.span)) / (props.cols > 0 ? props.cols : 2)) * 100}%;`"
>
  <view
    class="fmp-ui-descriptions-item"
    :class="[
      'fmp-ui-descriptions-item--' + resolvedSize,
      'fmp-ui-descriptions-item--' + resolvedPlacement,
      { 'fmp-ui-descriptions-item--bordered': isBordered }
    ]"
  >
    <view
      class="fmp-ui-descriptions-item__label"
      :class="'fmp-ui-descriptions-item__label--' + resolvedAlign"
    >
      <text v-if="props.label" class="fmp-ui-descriptions-item__label-text">{{ formattedLabel }}</text>
      <slot name="label" />
    </view>
    <view class="fmp-ui-descriptions-item__content">
      <text v-if="hasValue" class="fmp-ui-descriptions-item__value">{{ props.value }}</text>
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type {
  DescriptionsContext,
  DescriptionsLabelAlign,
  DescriptionsLabelPlacement,
  DescriptionsSize
} from '../descriptions/types'
import type { DescriptionsItemProps } from './types'

defineOptions({ name: 'NDescriptionsItem' })

const props = withDefaults(defineProps<DescriptionsItemProps>(), {
  label: '',
  value: '',
  span: 1,
  cols: 2
})

const parent = inject<DescriptionsContext | null>('fmp-ui-descriptions', null)

const isBordered = computed(() => (parent ? Boolean(parent.bordered.value) : false))
const resolvedPlacement = computed<DescriptionsLabelPlacement>(() =>
  parent ? parent.labelPlacement.value : 'top'
)
const resolvedAlign = computed<DescriptionsLabelAlign>(() =>
  parent ? parent.labelAlign.value : 'left'
)
const resolvedSize = computed<DescriptionsSize>(() => (parent ? parent.size.value : 'medium'))

const hasValue = computed(() => props.value !== '' && props.value !== undefined)

const formattedLabel = computed(() => {
  if (!props.label) return ''
  if (!isBordered.value && resolvedPlacement.value === 'left') {
    const sep = parent ? parent.separator.value : ':'
    return sep ? `${props.label}${sep}` : props.label
  }
  return props.label
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  box-sizing: border-box;
}
.fmp-ui-descriptions-item {
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 6px 10px 10px 0;
}
.fmp-ui-descriptions-item--top {
  flex-direction: column;
}
.fmp-ui-descriptions-item--left {
  flex-direction: row;
  align-items: stretch;
}
.fmp-ui-descriptions-item--bordered {
  padding: 0;
  border-right: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-descriptions-item__label {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  color: var(--fmp-ui-text-muted, rgb(118, 124, 130));
  font-size: 13px;
  line-height: 1.45;
}
.fmp-ui-descriptions-item__label--center {
  justify-content: center;
}
.fmp-ui-descriptions-item__label--right {
  justify-content: flex-end;
}
.fmp-ui-descriptions-item--top .fmp-ui-descriptions-item__label {
  margin-bottom: 3px;
}
.fmp-ui-descriptions-item--left .fmp-ui-descriptions-item__label {
  flex-shrink: 0;
  margin-right: 8px;
}
.fmp-ui-descriptions-item--bordered .fmp-ui-descriptions-item__label {
  margin: 0;
  padding: 8px 12px;
  background: var(--fmp-ui-surface-embedded, rgb(250, 250, 252));
}
.fmp-ui-descriptions-item--bordered.fmp-ui-descriptions-item--top .fmp-ui-descriptions-item__label {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-descriptions-item--bordered.fmp-ui-descriptions-item--left .fmp-ui-descriptions-item__label {
  min-width: 82px;
  border-right: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-descriptions-item__content {
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  line-height: 1.45;
}
.fmp-ui-descriptions-item--bordered .fmp-ui-descriptions-item__content {
  padding: 8px 12px;
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-descriptions-item--small.fmp-ui-descriptions-item--bordered .fmp-ui-descriptions-item__label,
.fmp-ui-descriptions-item--small.fmp-ui-descriptions-item--bordered .fmp-ui-descriptions-item__content {
  padding: 6px 10px;
}
.fmp-ui-descriptions-item--large.fmp-ui-descriptions-item--bordered .fmp-ui-descriptions-item__label,
.fmp-ui-descriptions-item--large.fmp-ui-descriptions-item--bordered .fmp-ui-descriptions-item__content {
  padding: 12px 14px;
}
.fmp-ui-descriptions-item__value {
  word-break: break-all;
}
</style>
