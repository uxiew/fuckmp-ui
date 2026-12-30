<template fmp-mode="native">
  <view class="fmp-ui-form-item" :class="[
    'fmp-ui-form-item--' + mergedSize,
    'fmp-ui-form-item--' + mergedPlacement
  ]">
    <view v-if="shouldShowLabel" class="fmp-ui-form-item__label"
      :class="'fmp-ui-form-item__label--' + mergedLabelAlign"
      :style="labelStyle">
      <text class="fmp-ui-form-item__label-text">{{ props.label }}</text>
      <text v-if="shouldShowRequireMark" class="fmp-ui-form-item__asterisk">*</text>
    </view>
    <view class="fmp-ui-form-item__main">
      <view class="fmp-ui-form-item__blank">
        <slot />
      </view>
      <view v-if="props.showFeedback && mergedFeedback" class="fmp-ui-form-item__feedback"
        :class="mergedStatus ? 'fmp-ui-form-item__feedback--' + mergedStatus : ''">
        <text>{{ mergedFeedback }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, provide, ref } from 'vue'
import type { FormContext, FormItemRule, FormLabelAlign, FormLabelPlacement, FormSize, FormValidationStatus } from '../form/types'
import type { FormItemProps } from './types'

defineOptions({ name: 'NFormItem' })

const props = withDefaults(defineProps<FormItemProps>(), {
  label: '',
  path: '',
  required: false,
  disabled: false,
  feedback: '',
  showFeedback: true,
  showLabel: true,
  showRequireMark: true
})

const form = inject<FormContext | null>('fmp-ui-form', null)
const innerError = ref('')

const mergedDisabled = computed(() => Boolean(props.disabled) || (form ? form.disabled.value : false))
const mergedSize = computed<FormSize>(() => props.size || (form ? form.size.value : 'medium') || 'medium')
const mergedPlacement = computed<FormLabelPlacement>(() => props.labelPlacement || (form ? form.labelPlacement.value : 'top') || 'top')
const mergedLabelAlign = computed<FormLabelAlign>(() => props.labelAlign || (form ? form.labelAlign.value : 'left') || 'left')

const labelStyle = computed(() => {
  if (mergedPlacement.value !== 'left') return ''
  const raw = props.labelWidth !== undefined && props.labelWidth !== ''
    ? props.labelWidth
    : (form ? form.labelWidth.value : 84)
  return typeof raw === 'number' ? 'width: ' + raw + 'px;' : 'width: ' + raw + ';'
})

const activeRules = computed<FormItemRule[]>(() => {
  const list: FormItemRule[] = []
  if (props.rule) {
    if (Array.isArray(props.rule)) list.push(...props.rule)
    else list.push(props.rule)
  }
  const fromForm = props.path && form?.rules.value ? form.rules.value[props.path] : undefined
  if (fromForm) {
    if (Array.isArray(fromForm)) list.push(...fromForm)
    else list.push(fromForm)
  }
  if (props.required && !list.some(item => item.required)) {
    list.push({ required: true, message: (props.label || props.path || '当前字段') + '不能为空' })
  }
  return list
})

const shouldShowLabel = computed(() => props.showLabel && Boolean(props.label))

const shouldShowRequireMark = computed(() => {
  if (!props.showRequireMark) return false
  if (form && !form.showRequireMark.value) return false
  return props.required || activeRules.value.some(item => Boolean(item.required))
})

const mergedStatus = computed<FormValidationStatus | ''>(() =>
  props.validationStatus || (innerError.value ? 'error' : '')
)

const mergedFeedback = computed(() => props.feedback || innerError.value)

function isEmptyValue(val: unknown): boolean {
  if (val === undefined || val === null) return true
  if (typeof val === 'string') return val.trim() === ''
  if (Array.isArray(val)) return val.length === 0
  return false
}

function matchesTrigger(rule: FormItemRule, trigger?: string): boolean {
  if (!trigger || trigger === 'submit' || !rule.trigger) return true
  if (Array.isArray(rule.trigger)) return rule.trigger.includes(trigger)
  return rule.trigger === trigger
}

function checkSingleRule(rule: FormItemRule, val: unknown): string {
  const fallbackMsg = rule.message || (props.label || props.path || '当前字段') + '不符合校验规则'
  if (rule.required && isEmptyValue(val)) {
    return rule.message || (props.label || props.path || '当前字段') + '不能为空'
  }
  if (isEmptyValue(val)) return ''
  if (typeof rule.min === 'number') {
    if (typeof val === 'number' && val < rule.min) return fallbackMsg
    if (typeof val === 'string' && val.length < rule.min) return fallbackMsg
    if (Array.isArray(val) && val.length < rule.min) return fallbackMsg
  }
  if (typeof rule.max === 'number') {
    if (typeof val === 'number' && val > rule.max) return fallbackMsg
    if (typeof val === 'string' && val.length > rule.max) return fallbackMsg
    if (Array.isArray(val) && val.length > rule.max) return fallbackMsg
  }
  if (rule.pattern && typeof val === 'string') {
    const regex = new RegExp(rule.pattern)
    if (!regex.test(val)) return fallbackMsg
  }
  return ''
}

function runValidate(trigger?: string): string {
  const rulesToRun = activeRules.value.filter(rule => matchesTrigger(rule, trigger))
  if (rulesToRun.length === 0) {
    if (!trigger || trigger === 'submit') innerError.value = ''
    return ''
  }
  const model = form?.model.value
  const currentValue = props.path && model ? model[props.path] : undefined
  for (const rule of rulesToRun) {
    const err = checkSingleRule(rule, currentValue)
    if (err) {
      innerError.value = err
      return err
    }
  }
  innerError.value = ''
  return ''
}

function clearValidate() {
  innerError.value = ''
}

function notifyBlur() {
  if (activeRules.value.some(rule => Boolean(rule.trigger))) {
    runValidate('blur')
  }
}

function notifyChange() {
  if (innerError.value || activeRules.value.some(rule => Boolean(rule.trigger))) {
    runValidate('change')
  }
}

onMounted(() => {
  if (props.path && form) {
    form.registerField({
      path: props.path,
      runValidate,
      clearValidate
    })
  }
})

onUnmounted(() => {
  if (props.path && form) {
    form.unregisterField(props.path)
  }
})

provide('fmp-ui-form-item', {
  disabled: mergedDisabled,
  size: mergedSize,
  status: mergedStatus,
  notifyBlur,
  notifyChange
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-form-item {
  display: flex;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-form-item--top {
  flex-direction: column;
  row-gap: 6px;
}
.fmp-ui-form-item--left {
  flex-direction: row;
  align-items: flex-start;
  column-gap: 12px;
}
.fmp-ui-form-item__label {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-shrink: 0;
  box-sizing: border-box;
  min-height: 22px;
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-form-item--left .fmp-ui-form-item__label {
  min-height: 34px;
}
.fmp-ui-form-item--small.fmp-ui-form-item--left .fmp-ui-form-item__label {
  min-height: 28px;
  font-size: 13px;
}
.fmp-ui-form-item--large.fmp-ui-form-item--left .fmp-ui-form-item__label {
  min-height: 40px;
  font-size: 15px;
}
.fmp-ui-form-item__label--right {
  justify-content: flex-end;
}
.fmp-ui-form-item__label-text {
  line-height: 1.4;
}
.fmp-ui-form-item__asterisk {
  margin-left: 3px;
  color: var(--fmp-ui-error-color, #d03050);
  font-weight: 600;
}
.fmp-ui-form-item__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.fmp-ui-form-item__blank {
  width: 100%;
}
.fmp-ui-form-item__feedback {
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.4;
  color: rgb(118, 124, 130);
  animation: fmp-ui-feedback-in 0.2s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
  transition: color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
@keyframes fmp-ui-feedback-in {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
.fmp-ui-form-item__feedback--error {
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-form-item__feedback--warning {
  color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-form-item__feedback--success {
  color: var(--fmp-ui-success-color, #18a058);
}
</style>
