<template fmp-mode="native">
  <view class="fmp-ui-input-frame" :class="[
    'fmp-ui-input-frame--' + mergedSize,
    {
      'fmp-ui-input-frame--focused': focused && !isDisabled,
      'fmp-ui-input-frame--with-clear': showClear || showPasswordToggle || props.loading,
      'fmp-ui-input-frame--round': props.round,
      'fmp-ui-input-frame--disabled': isDisabled,
      'fmp-ui-input-frame--textarea': props.type === 'textarea',
      'fmp-ui-input-frame--warning': mergedStatus === 'warning',
      'fmp-ui-input-frame--error': mergedStatus === 'error',
      'fmp-ui-input-frame--success': mergedStatus === 'success'
    }
  ]">
    <view v-if="slots.prefix" class="fmp-ui-input__prefix"><slot name="prefix" /></view>
    <textarea v-if="props.type === 'textarea'" class="fmp-ui-input fmp-ui-input--textarea"
      :style="textareaStyle" :auto-height="props.autosize"
      :value="value" :placeholder="props.placeholder" :disabled="isDisabled || props.readonly"
      :maxlength="props.maxlength" :focus="focusRequested && !props.disabled"
      @input="onInput" @focus="onFocus" @blur="onBlur" />
    <input v-else class="fmp-ui-input" :value="value" :placeholder="props.placeholder"
      :disabled="isDisabled || props.readonly" :password="isPasswordMasked"
      :maxlength="props.maxlength" :focus="focusRequested && !props.disabled"
      @input="onInput" @focus="onFocus" @blur="onBlur" />
    <view v-if="slots.suffix" class="fmp-ui-input__suffix"><slot name="suffix" /></view>
    <view v-if="props.loading" class="fmp-ui-input__spinner">
      <view class="fmp-ui-input__spinner-track" />
      <view class="fmp-ui-input__spinner-clip">
        <view class="fmp-ui-input__spinner-arc" />
      </view>
    </view>
    <button v-if="showPasswordToggle && !showClear" class="fmp-ui-input-eye"
      hover-class="fmp-ui-input-clear--pressed" aria-label="切换密码显示"
      @tap.stop="togglePassword">
      <text class="fmp-ui-input-eye__text">{{ passwordRevealed ? '隐' : '显' }}</text>
    </button>
    <button v-if="showClear" class="fmp-ui-input-clear" hover-class="fmp-ui-input-clear--pressed" aria-label="清空输入"
      @touchstart.stop="onClearStart" @touchend.stop="clear" @touchcancel.stop="onClearCancel" @tap.stop="clear">
      <text class="fmp-ui-input-clear-icon">×</text>
    </button>
    <text v-if="props.showCount" class="fmp-ui-input__count">{{ countText }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, nextTick, ref, useSlots, watch } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { InputProps, InputSize } from './types'

defineOptions({ name: 'NInput' })

const props = withDefaults(defineProps<InputProps>(), {
  defaultValue: '',
  placeholder: '',
  disabled: false,
  readonly: false,
  clearable: false,
  round: false,
  type: 'text',
  maxlength: 140,
  showCount: false,
  showPasswordOn: '',
  rows: 3,
  autosize: false,
  loading: false
})

const value = defineModel<string>('value', { default: '' })
const emit = defineEmits<{
  clear: []
  change: [value: string]
}>()

const slots = useSlots()
const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)
const focused = ref(false)
const focusRequested = ref(false)
const clearing = ref(false)
const dirtySinceFocus = ref(false)
const passwordRevealed = ref(false)
const defaultApplied = ref(false)

watch(
  () => props.defaultValue,
  nextDefault => {
    if (!defaultApplied.value && !value.value && nextDefault) {
      defaultApplied.value = true
      value.value = nextDefault
    }
  },
  { immediate: true }
)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))
const mergedSize = computed<InputSize>(() => props.size || (formItem ? formItem.size.value : 'medium') || 'medium')
const mergedStatus = computed(() => props.status || (formItem ? formItem.status.value : ''))
const showPasswordToggle = computed(() =>
  props.type === 'password' && Boolean(props.showPasswordOn) && !isDisabled.value
)
const isPasswordMasked = computed(() => props.type === 'password' && !passwordRevealed.value)
const showClear = computed(() =>
  props.clearable && !isDisabled.value && !props.readonly && value.value !== '' && (focused.value || clearing.value)
)
const countText = computed(() =>
  props.maxlength > 0 ? `${value.value.length} / ${props.maxlength}` : `${value.value.length}`
)
const textareaStyle = computed(() => {
  if (props.autosize) return 'min-height: 48px;'
  const rowCount = props.rows && props.rows > 0 ? Math.floor(props.rows) : 3
  return `height: ${rowCount * 22 + 6}px;`
})

function togglePassword() {
  if (isDisabled.value) return
  passwordRevealed.value = !passwordRevealed.value
}

function focus() {
  if (isDisabled.value) return
  focusRequested.value = false
  nextTick(() => {
    focusRequested.value = true
  })
}

function blur() {
  focusRequested.value = false
  focused.value = false
}

function clear() {
  if (!showClear.value) return
  clearing.value = false
  value.value = ''
  dirtySinceFocus.value = false
  emit('clear')
  if (formItem) formItem.notifyChange()
  focusRequested.value = false
  nextTick(() => {
    if (!isDisabled.value) focusRequested.value = true
  })
}

function onClearStart() {
  if (showClear.value) clearing.value = true
}

function onClearCancel() {
  clearing.value = false
}

function onFocus() {
  if (!isDisabled.value) {
    focused.value = true
  }
}

function onBlur() {
  focused.value = false
  focusRequested.value = false
  if (dirtySinceFocus.value) {
    dirtySinceFocus.value = false
    emit('change', value.value)
  }
  if (formItem) formItem.notifyBlur()
}

function onInput(event: unknown) {
  const e = event as {
    detail?: { value?: string }
    target?: { value?: string } | null
  }
  if (e && e.detail && typeof e.detail.value === 'string') {
    value.value = e.detail.value
  } else if (e && e.target && typeof e.target.value === 'string') {
    value.value = e.target.value
  }
  dirtySinceFocus.value = true
  if (formItem) formItem.notifyChange()
}

function clearValue() {
  if (isDisabled.value || props.readonly) return
  clearing.value = false
  dirtySinceFocus.value = false
  value.value = ''
  if (formItem) formItem.notifyChange()
}

defineExpose({
  focus,
  blur,
  clear: clearValue
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-input-frame {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 34px;
  padding: 0 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 3px);
  background: var(--fmp-ui-surface, #fff);
  transition:
    border-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-input-frame--tiny { min-height: 22px; padding: 0 8px; }
.fmp-ui-input-frame--small { min-height: 28px; padding: 0 10px; }
.fmp-ui-input-frame--large { min-height: 40px; padding: 0 14px; }
.fmp-ui-input-frame--round { border-radius: 17px; }
.fmp-ui-input-frame--textarea { align-items: flex-start; padding-top: 6px; padding-bottom: 6px; }
.fmp-ui-input-frame--focused {
  border-color: var(--fmp-ui-input-focus-border, var(--fmp-ui-primary-color, #18a058));
  box-shadow: 0 0 0 2px var(--fmp-ui-input-focus-ring, rgba(24, 160, 88, 0.2));
}
.fmp-ui-input-frame--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-input-frame--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-input-frame--warning.fmp-ui-input-frame--focused {
  border-color: var(--fmp-ui-warning-color, #f0a020);
  box-shadow: 0 0 0 2px rgba(240, 160, 32, 0.2);
}
.fmp-ui-input-frame--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-input-frame--error.fmp-ui-input-frame--focused {
  border-color: var(--fmp-ui-error-color, #d03050);
  box-shadow: 0 0 0 2px rgba(208, 48, 80, 0.2);
}
.fmp-ui-input-frame--disabled { background: rgb(250, 250, 252); opacity: 0.7; }
.fmp-ui-input {
  flex: 1;
  box-sizing: border-box;
  height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
}
.fmp-ui-input-frame--tiny .fmp-ui-input { height: 20px; font-size: 12px; }
.fmp-ui-input-frame--small .fmp-ui-input { height: 26px; }
.fmp-ui-input-frame--large .fmp-ui-input { height: 38px; font-size: 15px; }
.fmp-ui-input--textarea { height: 72px; width: 100%; }
.fmp-ui-input-frame--with-clear { padding-right: 34px; }
.fmp-ui-input__prefix { margin-right: 6px; color: rgb(118, 124, 130); font-size: 14px; }
.fmp-ui-input__suffix { margin-left: 6px; color: rgb(118, 124, 130); font-size: 14px; }
.fmp-ui-input-clear,
.fmp-ui-input-eye {
  position: absolute;
  top: 50%;
  right: 4px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  background: transparent;
  transition: opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-input-clear::after,
.fmp-ui-input-eye::after { border: 0; }
.fmp-ui-input-clear--pressed { opacity: 0.7; }
.fmp-ui-input-clear-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(194, 194, 194, 1);
  color: #fff;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
}
.fmp-ui-input-eye__text {
  padding: 1px 4px;
  border-radius: 3px;
  background: rgba(142, 148, 156, 0.14);
  color: rgb(82, 88, 96);
  font-size: 11px;
  line-height: 1.3;
}
.fmp-ui-input__spinner {
  position: relative;
  width: 14px;
  height: 14px;
  margin-left: 6px;
  animation: fmp-ui-input-spin 0.8s linear infinite;
}
.fmp-ui-input__spinner-track {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border: 1.5px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
  opacity: 0.24;
}
.fmp-ui-input__spinner-clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 7px;
  height: 14px;
  overflow: hidden;
}
.fmp-ui-input__spinner-arc {
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border: 1.5px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
}
@keyframes fmp-ui-input-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.fmp-ui-input__count {
  position: absolute;
  right: 8px;
  bottom: 4px;
  color: rgb(118, 124, 130);
  font-size: 12px;
}
</style>
