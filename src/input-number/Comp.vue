<template fmp-mode="native">
  <view class="fmp-ui-input-number" :class="[
    'fmp-ui-input-number--' + mergedSize,
    {
      'fmp-ui-input-number--both': props.buttonPlacement === 'both' && props.showButton,
      'fmp-ui-input-number--focused': focused && !isDisabled,
      'fmp-ui-input-number--disabled': isDisabled,
      'fmp-ui-input-number--success': mergedStatus === 'success',
      'fmp-ui-input-number--warning': mergedStatus === 'warning',
      'fmp-ui-input-number--error': mergedStatus === 'error'
    }
  ]">
    <button v-if="props.showButton && props.buttonPlacement === 'both'"
      class="fmp-ui-input-number__btn fmp-ui-input-number__btn--left"
      :class="{ 'fmp-ui-input-number__btn--disabled': !canDecrease }"
      :hover-class="canDecrease ? 'fmp-ui-input-number__btn--pressed' : 'none'"
      :disabled="!canDecrease" aria-label="减少" @tap.stop="decrease">
      <text class="fmp-ui-input-number__btn-text">−</text>
    </button>
    <view class="fmp-ui-input-number__prefix"><slot name="prefix" /></view>
    <input class="fmp-ui-input-number__field"
      :class="{ 'fmp-ui-input-number__field--centered': props.buttonPlacement === 'both' && props.showButton }"
      type="digit" :value="displayValue"
      :placeholder="props.placeholder" :disabled="isDisabled || props.readonly"
      @input="onInput" @focus="onFocus" @blur="onBlur" />
    <view class="fmp-ui-input-number__suffix"><slot name="suffix" /></view>
    <button v-if="props.showButton && props.buttonPlacement === 'both'"
      class="fmp-ui-input-number__btn fmp-ui-input-number__btn--right"
      :class="{ 'fmp-ui-input-number__btn--disabled': !canIncrease }"
      :hover-class="canIncrease ? 'fmp-ui-input-number__btn--pressed' : 'none'"
      :disabled="!canIncrease" aria-label="增加" @tap.stop="increase">
      <text class="fmp-ui-input-number__btn-text">＋</text>
    </button>
    <view v-else-if="props.showButton" class="fmp-ui-input-number__controls">
      <button class="fmp-ui-input-number__btn" :class="{ 'fmp-ui-input-number__btn--disabled': !canDecrease }"
        :hover-class="canDecrease ? 'fmp-ui-input-number__btn--pressed' : 'none'"
        :disabled="!canDecrease" aria-label="减少" @tap.stop="decrease">
        <text class="fmp-ui-input-number__btn-text">−</text>
      </button>
      <button class="fmp-ui-input-number__btn" :class="{ 'fmp-ui-input-number__btn--disabled': !canIncrease }"
        :hover-class="canIncrease ? 'fmp-ui-input-number__btn--pressed' : 'none'"
        :disabled="!canIncrease" aria-label="增加" @tap.stop="increase">
        <text class="fmp-ui-input-number__btn-text">＋</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { InputNumberProps, InputNumberSize } from './types'

defineOptions({ name: 'NInputNumber' })

const props = withDefaults(defineProps<InputNumberProps>(), {
  min: -9007199254740991,
  max: 9007199254740991,
  step: 1,
  precision: -1,
  disabled: false,
  readonly: false,
  showButton: true,
  buttonPlacement: 'right',
  placeholder: ''
})

const value = defineModel<number>('value', { default: 0 })
const emit = defineEmits<{ focus: []; blur: []; change: [val: number] }>()
const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)

const focused = ref(false)
const draft = ref('')
const hasDraft = ref(false)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))
const mergedSize = computed<InputNumberSize>(() => props.size || (formItem ? formItem.size.value : 'medium') || 'medium')
const mergedStatus = computed(() => props.status || (formItem ? formItem.status.value : ''))

const effectivePrecision = computed(() => {
  if (props.precision >= 0) return Math.min(12, Math.floor(props.precision))
  const stepText = String(props.step)
  const dot = stepText.indexOf('.')
  return dot === -1 ? 0 : Math.min(12, stepText.length - dot - 1)
})

const formattedValue = computed(() => {
  const num = Number.isFinite(value.value) ? value.value : 0
  return props.precision >= 0 ? num.toFixed(effectivePrecision.value) : String(num)
})

const displayValue = computed(() => (hasDraft.value ? draft.value : formattedValue.value))

const canDecrease = computed(() => !isDisabled.value && !props.readonly && value.value > props.min)
const canIncrease = computed(() => !isDisabled.value && !props.readonly && value.value < props.max)

function normalizeNumber(raw: number): number {
  const factor = Math.pow(10, effectivePrecision.value)
  const rounded = Math.round(raw * factor) / factor
  if (rounded < props.min) return props.min
  if (rounded > props.max) return props.max
  return rounded
}

function decrease() {
  if (!canDecrease.value) return
  const stepVal = props.step > 0 ? props.step : 1
  hasDraft.value = false
  const next = normalizeNumber(value.value - stepVal)
  value.value = next
  emit('change', next)
  if (formItem) formItem.notifyChange()
}

function increase() {
  if (!canIncrease.value) return
  const stepVal = props.step > 0 ? props.step : 1
  hasDraft.value = false
  const next = normalizeNumber(value.value + stepVal)
  value.value = next
  emit('change', next)
  if (formItem) formItem.notifyChange()
}

function onInput(event: Event | { detail: { value: string } }) {
  let text = ''
  if ('detail' in event && typeof event.detail === 'object') {
    text = event.detail.value
  } else if ('target' in event) {
    const field = event.target as HTMLInputElement | null
    if (field) text = field.value
  }
  draft.value = text
  hasDraft.value = true
  const parsed = Number(text)
  if (text.trim() !== '' && text !== '-' && !text.endsWith('.') && Number.isFinite(parsed)) {
    const next = normalizeNumber(parsed)
    value.value = next
    emit('change', next)
    if (formItem) formItem.notifyChange()
  }
}

function onFocus() {
  if (isDisabled.value) return
  focused.value = true
  emit('focus')
}

function onBlur() {
  focused.value = false
  if (hasDraft.value) {
    const parsed = Number(draft.value)
    if (draft.value.trim() !== '' && Number.isFinite(parsed)) {
      value.value = normalizeNumber(parsed)
    } else {
      value.value = normalizeNumber(value.value)
    }
    hasDraft.value = false
    draft.value = ''
  }
  emit('blur')
  if (formItem) formItem.notifyBlur()
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-input-number {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 34px;
  padding: 0 4px 0 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 3px);
  background: var(--fmp-ui-surface, #fff);
  transition:
    border-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-input-number--both { padding-left: 4px; padding-right: 4px; }
.fmp-ui-input-number--tiny { min-height: 22px; padding-left: 8px; }
.fmp-ui-input-number--small { min-height: 28px; padding-left: 10px; }
.fmp-ui-input-number--large { min-height: 40px; padding-left: 14px; }
.fmp-ui-input-number--both.fmp-ui-input-number--tiny,
.fmp-ui-input-number--both.fmp-ui-input-number--small,
.fmp-ui-input-number--both.fmp-ui-input-number--large { padding-left: 4px; }
.fmp-ui-input-number--focused {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.2);
}
.fmp-ui-input-number--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-input-number--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-input-number--warning.fmp-ui-input-number--focused {
  border-color: var(--fmp-ui-warning-color, #f0a020);
  box-shadow: 0 0 0 2px rgba(240, 160, 32, 0.2);
}
.fmp-ui-input-number--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-input-number--error.fmp-ui-input-number--focused {
  border-color: var(--fmp-ui-error-color, #d03050);
  box-shadow: 0 0 0 2px rgba(208, 48, 80, 0.2);
}
.fmp-ui-input-number--disabled { background: rgb(250, 250, 252); opacity: 0.7; }
.fmp-ui-input-number__field {
  flex: 1;
  height: 32px;
  border: 0;
  background: transparent;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
}
.fmp-ui-input-number__field--centered { text-align: center; }
.fmp-ui-input-number--tiny .fmp-ui-input-number__field { height: 20px; font-size: 12px; }
.fmp-ui-input-number--small .fmp-ui-input-number__field { height: 26px; }
.fmp-ui-input-number--large .fmp-ui-input-number__field { height: 38px; font-size: 15px; }
.fmp-ui-input-number__prefix,
.fmp-ui-input-number__suffix {
  color: rgb(118, 124, 130);
  font-size: 14px;
}
.fmp-ui-input-number__controls {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 2px;
  margin-left: 6px;
}
.fmp-ui-input-number__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border-radius: 2px;
  background: rgba(46, 51, 56, 0.05);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.14s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-input-number__btn--left { margin-right: 6px; }
.fmp-ui-input-number__btn--right { margin-left: 6px; }
.fmp-ui-input-number__btn::after { border: 0; }
.fmp-ui-input-number__btn--pressed {
  background: rgba(46, 51, 56, 0.13);
  transform: scale(0.94);
}
.fmp-ui-input-number__btn--disabled { opacity: 0.35; }
.fmp-ui-input-number__btn-text {
  font-size: 15px;
  line-height: 1;
}
</style>
