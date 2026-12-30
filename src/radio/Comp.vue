<template fmp-mode="native">
  <view class="fmp-ui-radio" :class="[
    'fmp-ui-radio--' + props.size,
    { 'fmp-ui-radio--checked': isChecked, 'fmp-ui-radio--disabled': isDisabled }
  ]" :hover-class="isDisabled ? 'none' : 'fmp-ui-radio--pressed'" @tap="onTap">
    <view class="fmp-ui-radio__indicator">
      <view class="fmp-ui-radio__dot" />
    </view>
    <text v-if="props.label" class="fmp-ui-radio__label">{{ props.label }}</text>
    <slot v-else />
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { RadioProps } from './types'
import type { RadioGroupContext } from '../radio-group/types'

defineOptions({ name: 'NRadio' })

const props = withDefaults(defineProps<RadioProps>(), { label: '', disabled: false, size: 'medium' })
const checked = defineModel<boolean>('checked', { default: false })
const group = inject<RadioGroupContext | null>('fmp-ui-radio-group', null)
const isChecked = computed(() => group ? props.value != null && group.value.value === props.value : checked.value)
const isDisabled = computed(() => props.disabled || (group ? group.disabled.value : false))

function onTap() {
  if (isDisabled.value) return
  if (group) {
    if (props.value != null) group.select(props.value)
  } else {
    checked.value = true
  }
}
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-radio {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  transition: opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-radio__indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 50%;
  background: #fff;
  transition:
    border-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-radio--pressed .fmp-ui-radio__indicator {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.18);
}
.fmp-ui-radio--small .fmp-ui-radio__indicator { width: 14px; height: 14px; }
.fmp-ui-radio--large .fmp-ui-radio__indicator { width: 18px; height: 18px; }
.fmp-ui-radio--checked .fmp-ui-radio__indicator { border-color: var(--fmp-ui-primary-color, #18a058); }
.fmp-ui-radio__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--fmp-ui-primary-color, #18a058);
  opacity: 0;
  transform: scale(0.4);
  transition:
    opacity 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-radio--small .fmp-ui-radio__dot { width: 7px; height: 7px; }
.fmp-ui-radio--large .fmp-ui-radio__dot { width: 10px; height: 10px; }
.fmp-ui-radio--checked .fmp-ui-radio__dot {
  opacity: 1;
  transform: scale(1);
}
.fmp-ui-radio--disabled { opacity: 0.5; }
</style>
