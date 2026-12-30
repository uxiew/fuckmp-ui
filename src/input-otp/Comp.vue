<template fmp-mode="native">
  <view
    class="fmp-ui-input-otp"
    :class="[
      'fmp-ui-input-otp--' + (props.size || 'medium'),
      'fmp-ui-input-otp--' + (props.status || 'default'),
      {
        'fmp-ui-input-otp--block': props.block,
        'fmp-ui-input-otp--disabled': props.disabled
      }
    ]"
    :style="rootGapStyle"
  >
    <input
      class="fmp-ui-input-otp__native"
      :type="props.type === 'text' ? 'text' : 'number'"
      :value="value"
      :maxlength="safeLength"
      :disabled="props.disabled"
      @input="onInput"
      @focus="onFocus"
      @blur="onBlur"
    />
    <view
      v-for="cell in cells"
      :key="cell.index"
      class="fmp-ui-input-otp__cell"
      :class="{
        'fmp-ui-input-otp__cell--active': cell.active,
        'fmp-ui-input-otp__cell--filled': cell.filled
      }"
    >
      <text v-if="cell.filled" class="fmp-ui-input-otp__char">{{ cell.display }}</text>
      <view v-else-if="cell.active" class="fmp-ui-input-otp__caret" />
      <text v-else-if="cell.placeholder" class="fmp-ui-input-otp__placeholder">{{ cell.placeholder }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { InputOtpProps } from './types'

interface OtpCellView {
  index: number
  filled: boolean
  active: boolean
  display: string
  placeholder: string
}

defineOptions({ name: 'NInputOtp' })

const props = withDefaults(defineProps<InputOtpProps>(), {
  length: 6,
  mask: false,
  type: 'number',
  size: 'medium',
  status: 'default',
  disabled: false,
  block: false,
  gap: 8,
  placeholder: ''
})

const value = defineModel<string>('value', { default: '' })

const emit = defineEmits<{
  finish: [code: string]
  focus: []
  blur: []
  updateValue: [code: string]
}>()

const focused = ref(false)
const cells = ref<OtpCellView[]>([])

const safeLength = computed(() => {
  const n = Math.floor(props.length || 6)
  return n < 1 ? 1 : n > 12 ? 12 : n
})

const rootGapStyle = computed(() => {
  const g = props.gap === undefined ? 8 : Math.max(0, Math.floor(props.gap))
  return `column-gap: ${g}px;`
})

watch(
  () => [value.value, props.length, props.mask, props.placeholder, focused.value, props.disabled],
  () => {
    const raw = value.value || ''
    const total = safeLength.value
    const activeIdx = focused.value && !props.disabled ? Math.min(raw.length, total - 1) : -1
    const ph = props.placeholder || ''
    const next: OtpCellView[] = []
    for (let i = 0; i < total; i += 1) {
      const ch = i < raw.length ? raw.charAt(i) : ''
      const filled = ch !== ''
      next.push({
        index: i,
        filled,
        active: activeIdx === i && !filled,
        display: filled ? (props.mask ? '•' : ch) : '',
        placeholder: !filled && ph ? (ph.length > i ? ph.charAt(i) : ph.charAt(0)) : ''
      })
    }
    cells.value = next
  },
  { immediate: true }
)

function onInput(event: unknown) {
  if (props.disabled) return
  const e = event as { detail?: { value?: string } }
  let next = `${e?.detail?.value ?? ''}`
  if (props.type !== 'text') {
    next = next.replace(/[^0-9]/g, '')
  }
  const limit = safeLength.value
  if (next.length > limit) {
    next = next.slice(0, limit)
  }
  value.value = next
  emit('updateValue', next)
  if (next.length === limit) {
    emit('finish', next)
  }
}

function onFocus() {
  if (props.disabled) return
  focused.value = true
  emit('focus')
}

function onBlur() {
  focused.value = false
  emit('blur')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-input-otp {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
}
.fmp-ui-input-otp--block {
  display: flex;
  width: 100%;
}
.fmp-ui-input-otp--disabled {
  opacity: 0.5;
}
.fmp-ui-input-otp__native {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  opacity: 0;
  color: transparent;
}
.fmp-ui-input-otp__cell {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 40px;
  height: 44px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
  transition:
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-input-otp--block .fmp-ui-input-otp__cell {
  flex: 1;
  width: auto;
}
.fmp-ui-input-otp--small .fmp-ui-input-otp__cell {
  width: 34px;
  height: 36px;
}
.fmp-ui-input-otp--large .fmp-ui-input-otp__cell {
  width: 46px;
  height: 50px;
}
.fmp-ui-input-otp__cell--active {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.18);
}
.fmp-ui-input-otp--warning .fmp-ui-input-otp__cell {
  border-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-input-otp--error .fmp-ui-input-otp__cell {
  border-color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-input-otp__char {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 18px;
  font-weight: 600;
  line-height: 1;
  animation: fmp-ui-otp-pop 0.16s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
.fmp-ui-input-otp--small .fmp-ui-input-otp__char {
  font-size: 15px;
}
.fmp-ui-input-otp--large .fmp-ui-input-otp__char {
  font-size: 20px;
}
.fmp-ui-input-otp__placeholder {
  color: rgb(194, 194, 194);
  font-size: 16px;
}
.fmp-ui-input-otp__caret {
  width: 1.5px;
  height: 18px;
  background: var(--fmp-ui-primary-color, #18a058);
  animation: fmp-ui-otp-caret 1s steps(1) infinite both;
}
@keyframes fmp-ui-otp-caret {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
@keyframes fmp-ui-otp-pop {
  0% { opacity: 0.4; transform: scale(0.84); }
  100% { opacity: 1; transform: scale(1); }
}
</style>
