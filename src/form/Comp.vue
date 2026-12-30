<template fmp-mode="native">
  <view class="fmp-ui-form" :class="'fmp-ui-form--' + mergedSize">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, provide, toRef } from 'vue'
import type {
  FormLabelAlign,
  FormLabelPlacement,
  FormProps,
  FormRegisteredField,
  FormSize,
  FormValidateResult,
  FormValidationError
} from './types'

defineOptions({ name: 'NForm' })

const props = withDefaults(defineProps<FormProps>(), {
  disabled: false,
  size: 'medium',
  labelPlacement: 'top',
  labelWidth: 84,
  labelAlign: 'left',
  showRequireMark: true
})

const fields: FormRegisteredField[] = []

const mergedDisabled = computed(() => Boolean(props.disabled))
const mergedSize = computed<FormSize>(() => props.size || 'medium')
const mergedLabelPlacement = computed<FormLabelPlacement>(() => props.labelPlacement || 'top')
const mergedLabelWidth = computed<number | string>(() => (props.labelWidth !== undefined && props.labelWidth !== '' ? props.labelWidth : 84))
const mergedLabelAlign = computed<FormLabelAlign>(() => props.labelAlign || 'left')
const mergedShowRequireMark = computed(() => props.showRequireMark !== false)

function registerField(field: FormRegisteredField) {
  if (!field.path) return
  const existingIndex = fields.findIndex(item => item.path === field.path)
  if (existingIndex >= 0) {
    fields.splice(existingIndex, 1, field)
  } else {
    fields.push(field)
  }
}

function unregisterField(path: string) {
  const idx = fields.findIndex(item => item.path === path)
  if (idx >= 0) fields.splice(idx, 1)
}

async function validate(): Promise<FormValidateResult> {
  const errors: FormValidationError[] = []
  const warnings: FormValidationError[] = []
  for (const field of fields) {
    const res = field.runValidate('submit')
    if (typeof res === 'string') {
      if (res) errors.push({ path: field.path, message: res })
    } else if (res && res.message) {
      if (res.level === 'warning') warnings.push({ path: field.path, message: res.message })
      else errors.push({ path: field.path, message: res.message })
    }
  }
  if (warnings.length > 0) {
    return {
      valid: errors.length === 0,
      errors,
      warnings
    }
  }
  return {
    valid: errors.length === 0,
    errors
  }
}

function restoreValidation() {
  for (const field of fields) {
    field.clearValidate()
  }
}

provide('fmp-ui-form', {
  model: toRef(props, 'model'),
  rules: toRef(props, 'rules'),
  disabled: mergedDisabled,
  size: mergedSize,
  labelPlacement: mergedLabelPlacement,
  labelWidth: mergedLabelWidth,
  labelAlign: mergedLabelAlign,
  showRequireMark: mergedShowRequireMark,
  registerField,
  unregisterField
})

defineExpose({
  validate,
  restoreValidation
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-form {
  display: flex;
  flex-direction: column;
  row-gap: 14px;
  box-sizing: border-box;
  width: 100%;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-form--small {
  row-gap: 10px;
}
.fmp-ui-form--large {
  row-gap: 18px;
}
</style>
