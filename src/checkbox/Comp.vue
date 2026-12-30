<template fmp-mode="native">
  <view class="fmp-ui-checkbox" :class="[
    'fmp-ui-checkbox--' + props.size,
    {
      'fmp-ui-checkbox--checked': isChecked,
      'fmp-ui-checkbox--indeterminate': props.indeterminate && !isChecked,
      'fmp-ui-checkbox--disabled': isDisabled
    }
  ]" :hover-class="isDisabled ? 'none' : 'fmp-ui-checkbox--pressed'" @tap="onTap">
    <view class="fmp-ui-checkbox__indicator">
      <view class="fmp-ui-checkbox__mark" />
      <view class="fmp-ui-checkbox__dash" />
    </view>
    <text v-if="props.label" class="fmp-ui-checkbox__label">{{ props.label }}</text>
    <slot v-else />
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { CheckboxProps, CheckboxValue } from './types'
import type { CheckboxGroupContext } from '../checkbox-group/types'

defineOptions({ name: 'NCheckbox' })

const props = withDefaults(defineProps<CheckboxProps>(), {
  label: '',
  disabled: false,
  indeterminate: false,
  checkedValue: true,
  uncheckedValue: false,
  size: 'medium'
})
const checked = defineModel<CheckboxValue>('checked', { default: false })
const group = inject<CheckboxGroupContext | null>('fmp-ui-checkbox-group', null)

const isChecked = computed(() =>
  group
    ? props.value != null && group.value.value.includes(props.value)
    : checked.value === props.checkedValue
)

const isDisabled = computed(() => {
  if (props.disabled) return true
  if (!group) return false
  if (group.disabled.value) return true
  const maxVal = group.max?.value ?? 0
  if (maxVal > 0 && !isChecked.value && group.value.value.length >= maxVal) return true
  const minVal = group.min?.value ?? 0
  if (minVal > 0 && isChecked.value && group.value.value.length <= minVal) return true
  return false
})

function onTap() {
  if (isDisabled.value) return
  if (group) {
    if (props.value != null) group.toggle(props.value, !isChecked.value)
  } else {
    checked.value = isChecked.value ? props.uncheckedValue : props.checkedValue
  }
}
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  transition: opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-checkbox__indicator {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 2px;
  background: var(--fmp-ui-surface, #fff);
  transition:
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-checkbox--pressed .fmp-ui-checkbox__indicator {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.18);
}
.fmp-ui-checkbox--small .fmp-ui-checkbox__indicator { width: 14px; height: 14px; }
.fmp-ui-checkbox--large .fmp-ui-checkbox__indicator { width: 18px; height: 18px; }
.fmp-ui-checkbox--checked .fmp-ui-checkbox__indicator,
.fmp-ui-checkbox--indeterminate .fmp-ui-checkbox__indicator {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-checkbox__mark {
  position: absolute;
  box-sizing: border-box;
  width: 5px;
  height: 9px;
  margin-top: -2px;
  border: solid var(--fmp-ui-on-primary, #fff);
  border-width: 0 2px 2px 0;
  opacity: 0;
  transform: rotate(45deg) scale(0.45);
  transition:
    opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-checkbox--checked .fmp-ui-checkbox__mark {
  opacity: 1;
  transform: rotate(45deg) scale(1);
}
.fmp-ui-checkbox__dash {
  position: absolute;
  width: 8px;
  height: 2px;
  background: var(--fmp-ui-on-primary, #fff);
  opacity: 0;
  transform: scale(0.45);
  transition:
    opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-checkbox--indeterminate .fmp-ui-checkbox__dash {
  opacity: 1;
  transform: scale(1);
}
.fmp-ui-checkbox--disabled { opacity: 0.5; }
.fmp-ui-checkbox--disabled .fmp-ui-checkbox__indicator {
  border-color: var(--fmp-ui-checkbox-disabled-border, rgb(224, 224, 230));
  background: var(--fmp-ui-checkbox-disabled-background, rgb(250, 250, 252));
}
.fmp-ui-checkbox--disabled.fmp-ui-checkbox--checked .fmp-ui-checkbox__indicator,
.fmp-ui-checkbox--disabled.fmp-ui-checkbox--indeterminate .fmp-ui-checkbox__indicator {
  background: var(--fmp-ui-checkbox-disabled-background, rgb(250, 250, 252));
  border-color: var(--fmp-ui-checkbox-disabled-border, rgb(224, 224, 230));
}
/* 禁用勾选如果还用白勾，浅灰底上几乎看不见。Naive 禁用勾是 textColorDisabled。 */
.fmp-ui-checkbox--disabled .fmp-ui-checkbox__mark {
  border-color: rgb(194, 194, 194);
}
.fmp-ui-checkbox--disabled .fmp-ui-checkbox__dash {
  background: rgb(194, 194, 194);
}
</style>
