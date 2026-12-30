<template fmp-mode="native" fmp-host-style="display: flex;">
  <view
    class="fmp-ui-radio-button"
    :class="[
      'fmp-ui-radio-button--' + (props.size || 'medium'),
      {
        'fmp-ui-radio-button--checked': isChecked,
        'fmp-ui-radio-button--disabled': isDisabled
      }
    ]"
    :hover-class="isDisabled ? 'none' : 'fmp-ui-radio-button--pressed'"
    :hover-stay-time="100"
    @tap="onTap"
  >
    <text v-if="props.label" class="fmp-ui-radio-button__label">{{ props.label }}</text>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { RadioGroupContext } from '../radio-group/types'
import type { RadioButtonProps } from './types'

defineOptions({ name: 'NRadioButton' })

const props = withDefaults(defineProps<RadioButtonProps>(), {
  value: '',
  label: '',
  size: 'medium',
  disabled: false
})

const checked = defineModel<boolean>('checked', { default: false })
const emit = defineEmits<{
  change: [isChecked: boolean]
}>()

const group = inject<RadioGroupContext | null>('fmp-ui-radio-group', null)

const isChecked = computed(() =>
  group ? group.value.value === props.value : Boolean(checked.value)
)

const isDisabled = computed(() =>
  Boolean(props.disabled || (group ? group.disabled.value : false))
)

function onTap() {
  if (isDisabled.value || isChecked.value) return
  if (group) {
    group.select(props.value)
  } else {
    checked.value = true
  }
  emit('change', true)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
}
.fmp-ui-radio-button {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 34px;
  padding: 0 14px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: var(--fmp-ui-surface, #ffffff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  transition:
    background-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-radio-button--small {
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
}
.fmp-ui-radio-button--large {
  height: 40px;
  padding: 0 18px;
  font-size: 15px;
}
.fmp-ui-radio-button--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-radio-button--checked {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: rgba(24, 160, 88, 0.1);
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-radio-button--disabled {
  opacity: 0.45;
}
.fmp-ui-radio-button__label {
  line-height: 1.2;
}
</style>
