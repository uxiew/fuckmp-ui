<template fmp-mode="native">
  <view class="fmp-ui-checkbox-group"><slot /></view>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { CheckboxGroupProps } from './types'
import type { CheckboxValue } from '../checkbox/types'

defineOptions({ name: 'NCheckboxGroup' })

const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  disabled: false,
  min: 0,
  max: 0
})
const value = defineModel<CheckboxValue[]>('value', { default: () => [] })

const mergedDisabled = computed(() => props.disabled === true)
const minLimit = computed(() => (props.min && props.min > 0 ? Math.floor(props.min) : 0))
const maxLimit = computed(() => (props.max && props.max > 0 ? Math.floor(props.max) : 0))

function toggle(item: CheckboxValue, checked: boolean) {
  if (mergedDisabled.value) return
  if (checked && maxLimit.value > 0 && !value.value.includes(item) && value.value.length >= maxLimit.value) {
    return
  }
  if (!checked && minLimit.value > 0 && value.value.includes(item) && value.value.length <= minLimit.value) {
    return
  }
  const next = value.value.filter(entry => entry !== item)
  if (checked) next.push(item)
  value.value = next
}

provide('fmp-ui-checkbox-group', {
  value,
  disabled: mergedDisabled,
  min: minLimit,
  max: maxLimit,
  toggle
})
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-checkbox-group { color: var(--fmp-ui-text-color, rgb(51, 54, 57)); }
</style>
