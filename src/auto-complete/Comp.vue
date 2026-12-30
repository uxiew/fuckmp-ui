<template fmp-mode="native">
  <view class="fmp-ui-auto-complete">
    <view
      class="fmp-ui-auto-complete__control"
      :class="[
        'fmp-ui-auto-complete__control--' + (props.size || 'medium'),
        'fmp-ui-auto-complete__control--' + (props.status || 'default'),
        {
          'fmp-ui-auto-complete__control--focused': focused,
          'fmp-ui-auto-complete__control--disabled': props.disabled
        }
      ]"
    >
      <input
        class="fmp-ui-auto-complete__input"
        :value="value"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />
      <view
        v-if="props.clearable && value && !props.disabled"
        class="fmp-ui-auto-complete__clear"
        hover-class="fmp-ui-auto-complete__clear--pressed"
        @tap.stop="onClear"
      >
        <text class="fmp-ui-auto-complete__clear-icon">×</text>
      </view>
    </view>

    <view
      v-if="panelOpen && !closing"
      class="fmp-ui-auto-complete__mask"
      @tap.stop="closeDropdown"
    />

    <view
      v-if="panelOpen"
      class="fmp-ui-auto-complete__dropdown"
      :class="{ 'fmp-ui-auto-complete__dropdown--closing': closing }"
      @tap.stop="noop"
    >
      <scroll-view v-if="candidates.length > 0" scroll-y class="fmp-ui-auto-complete__scroll">
        <view
          v-for="opt in candidates"
          :key="opt.value"
          class="fmp-ui-auto-complete__option"
          :class="{
            'fmp-ui-auto-complete__option--active': opt.value === value,
            'fmp-ui-auto-complete__option--disabled': opt.disabled
          }"
          :hover-class="opt.disabled ? 'none' : 'fmp-ui-auto-complete__option--pressed'"
          @tap.stop="selectOption(opt)"
        >
          <text class="fmp-ui-auto-complete__option-label">{{ opt.label }}</text>
        </view>
      </scroll-view>
      <view v-else-if="props.showEmpty" class="fmp-ui-auto-complete__empty">
        <text class="fmp-ui-auto-complete__empty-text">{{ props.emptyText || '无匹配建议' }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { AutoCompleteOptionObject, AutoCompleteProps } from './types'

defineOptions({ name: 'NAutoComplete' })

const props = withDefaults(defineProps<AutoCompleteProps>(), {
  options: () => [],
  placeholder: '请输入',
  clearable: false,
  disabled: false,
  size: 'medium',
  status: 'default',
  emptyText: '无匹配建议',
  showEmpty: false
})

const value = defineModel<string>('value', { default: '' })

const emit = defineEmits<{
  select: [selected: string]
  focus: []
  blur: []
  clear: []
  updateValue: [next: string]
}>()

const focused = ref(false)
const open = ref(false)
const closing = ref(false)
const leaveSeq = ref(0)
const candidates = ref<AutoCompleteOptionObject[]>([])

watch(
  () => [props.options, value.value],
  () => {
    const rawList = Array.isArray(props.options) ? props.options : []
    const q = (value.value || '').trim().toLowerCase()
    const next: AutoCompleteOptionObject[] = []
    for (let i = 0; i < rawList.length; i += 1) {
      const item = rawList[i]
      const obj: AutoCompleteOptionObject =
        typeof item === 'string'
          ? { label: item, value: item, disabled: false }
          : {
              label: item?.label ?? item?.value ?? '',
              value: item?.value ?? item?.label ?? '',
              disabled: !!item?.disabled
            }
      if (!q || obj.label.toLowerCase().includes(q) || obj.value.toLowerCase().includes(q)) {
        next.push(obj)
      }
    }
    candidates.value = next
  },
  { immediate: true }
)

const panelOpen = computed(
  () => (open.value || closing.value) && (candidates.value.length > 0 || !!props.showEmpty)
)

function openDropdown() {
  leaveSeq.value = leaveSeq.value + 1
  closing.value = false
  open.value = true
}

function closeDropdown() {
  if (!open.value) return
  const seq = leaveSeq.value + 1
  leaveSeq.value = seq
  open.value = false
  if (typeof setTimeout === 'function') {
    closing.value = true
    setTimeout(() => {
      if (leaveSeq.value === seq && !open.value) {
        closing.value = false
      }
    }, 150)
  } else {
    closing.value = false
  }
}

onUnmounted(() => {
  leaveSeq.value = leaveSeq.value + 1
  closing.value = false
})

function onInput(event: unknown) {
  if (props.disabled) return
  const e = event as { detail?: { value?: string } }
  const next = `${e?.detail?.value ?? ''}`
  value.value = next
  emit('updateValue', next)
  openDropdown()
}

function onFocus() {
  if (props.disabled) return
  focused.value = true
  openDropdown()
  emit('focus')
}

function onBlur() {
  focused.value = false
  emit('blur')
}

function onClear() {
  if (props.disabled) return
  value.value = ''
  emit('clear')
  emit('updateValue', '')
  closeDropdown()
}

function selectOption(opt: AutoCompleteOptionObject) {
  if (props.disabled || opt.disabled) return
  value.value = opt.value
  emit('select', opt.value)
  emit('updateValue', opt.value)
  closeDropdown()
}

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-auto-complete {
  position: relative;
  width: 100%;
}
.fmp-ui-auto-complete__control {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: var(--fmp-ui-surface, #ffffff);
  transition:
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-auto-complete__control--small {
  height: 30px;
  padding: 0 10px;
}
.fmp-ui-auto-complete__control--large {
  height: 42px;
  padding: 0 14px;
}
.fmp-ui-auto-complete__control--focused {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.16);
}
.fmp-ui-auto-complete__control--warning {
  border-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-auto-complete__control--error {
  border-color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-auto-complete__control--disabled {
  opacity: 0.55;
  background: rgb(250, 250, 252);
}
.fmp-ui-auto-complete__input {
  flex: 1;
  min-width: 0;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
}
.fmp-ui-auto-complete__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-left: 6px;
  border-radius: 50%;
  background: rgba(142, 148, 156, 0.16);
}
.fmp-ui-auto-complete__clear--pressed {
  background: rgba(142, 148, 156, 0.28);
}
.fmp-ui-auto-complete__clear-icon {
  color: rgb(96, 102, 110);
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-auto-complete__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 949;
  background: transparent;
}
.fmp-ui-auto-complete__dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: 950;
  margin-top: 4px;
  padding: 4px 0;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
  animation: fmp-ui-ac-in 0.18s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
.fmp-ui-auto-complete__dropdown--closing {
  animation: fmp-ui-ac-out 0.15s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-auto-complete__scroll {
  max-height: 180px;
}
.fmp-ui-auto-complete__option {
  display: flex;
  align-items: center;
  padding: 9px 12px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
}
.fmp-ui-auto-complete__option--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-auto-complete__option--active {
  background: rgba(24, 160, 88, 0.08);
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-auto-complete__option--disabled {
  opacity: 0.45;
}
.fmp-ui-auto-complete__option-label {
  line-height: 1.35;
}
.fmp-ui-auto-complete__empty {
  padding: 12px;
  text-align: center;
}
.fmp-ui-auto-complete__empty-text {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
@keyframes fmp-ui-ac-in {
  0% { opacity: 0; transform: translateY(-4px) scale(0.98); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes fmp-ui-ac-out {
  0% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
</style>
