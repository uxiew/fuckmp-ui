<template fmp-mode="native">
  <view class="fmp-ui-mention">
    <view
      class="fmp-ui-mention__control"
      :class="{
        'fmp-ui-mention__control--textarea': props.type === 'textarea',
        'fmp-ui-mention__control--focused': focused,
        'fmp-ui-mention__control--disabled': props.disabled
      }"
    >
      <textarea
        v-if="props.type === 'textarea'"
        class="fmp-ui-mention__textarea"
        :value="value"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />
      <input
        v-else
        class="fmp-ui-mention__input"
        :value="value"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />
      <view
        v-if="props.clearable && value && !props.disabled"
        class="fmp-ui-mention__clear"
        hover-class="fmp-ui-mention__clear--pressed"
        @tap.stop="onClear"
      >
        <text class="fmp-ui-mention__clear-icon">×</text>
      </view>
    </view>

    <view
      v-if="panelVisible && !closing"
      class="fmp-ui-mention__mask"
      @tap.stop="closePanel"
    />

    <view
      v-if="panelVisible"
      class="fmp-ui-mention__dropdown"
      :class="{ 'fmp-ui-mention__dropdown--closing': closing }"
      @tap.stop="noop"
    >
      <scroll-view scroll-y class="fmp-ui-mention__scroll">
        <view
          v-for="item in filteredOptions"
          :key="item.value"
          class="fmp-ui-mention__option"
          :class="{ 'fmp-ui-mention__option--disabled': item.disabled }"
          :hover-class="item.disabled ? 'none' : 'fmp-ui-mention__option--pressed'"
          @tap.stop="pickOption(item)"
        >
          <view class="fmp-ui-mention__avatar">
            <text class="fmp-ui-mention__avatar-text">{{ item.avatarText || item.label.slice(0, 1) }}</text>
          </view>
          <view class="fmp-ui-mention__meta">
            <text class="fmp-ui-mention__label">{{ item.label }}</text>
            <text class="fmp-ui-mention__handle">{{ activePrefix }}{{ item.value }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { MentionOption, MentionProps } from './types'

defineOptions({ name: 'NMention' })

const props = withDefaults(defineProps<MentionProps>(), {
  options: () => [],
  prefix: '@',
  separator: ' ',
  type: 'input',
  placeholder: '输入 @ 提及成员',
  disabled: false,
  clearable: false
})

const value = defineModel<string>('value', { default: '' })

const emit = defineEmits<{
  select: [option: MentionOption]
  search: [payload: { pattern: string; prefix: string }]
  focus: []
  blur: []
  updateValue: [next: string]
}>()

const focused = ref(false)
const open = ref(false)
const closing = ref(false)
const leaveSeq = ref(0)
const tokenStart = ref(-1)
const cursorEnd = ref(0)
const queryPattern = ref('')
const filteredOptions = ref<MentionOption[]>([])

const activePrefix = computed(() => (props.prefix ? props.prefix.charAt(0) : '@'))

const panelVisible = computed(() => (open.value || closing.value) && filteredOptions.value.length > 0)

watch(
  () => [props.options, queryPattern.value],
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const q = queryPattern.value.trim().toLowerCase()
    const next: MentionOption[] = []
    for (let i = 0; i < src.length; i += 1) {
      const opt = src[i]
      if (!opt) continue
      if (!q || opt.label.toLowerCase().includes(q) || opt.value.toLowerCase().includes(q)) {
        next.push(opt)
      }
    }
    filteredOptions.value = next
  },
  { immediate: true }
)

function openPanel() {
  leaveSeq.value = leaveSeq.value + 1
  closing.value = false
  open.value = true
}

function closePanel() {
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

function detectMention(text: string, cursorPos: number) {
  const pref = activePrefix.value
  const sep = props.separator || ' '
  const upto = text.slice(0, cursorPos)
  const lastIdx = upto.lastIndexOf(pref)
  if (lastIdx < 0) {
    tokenStart.value = -1
    closePanel()
    return
  }
  const before = lastIdx > 0 ? upto.charAt(lastIdx - 1) : sep
  if (lastIdx > 0 && before !== sep && before !== '\n') {
    tokenStart.value = -1
    closePanel()
    return
  }
  const frag = upto.slice(lastIdx + 1)
  if (frag.includes(sep) || frag.includes('\n')) {
    tokenStart.value = -1
    closePanel()
    return
  }
  tokenStart.value = lastIdx
  cursorEnd.value = cursorPos
  queryPattern.value = frag
  openPanel()
  emit('search', { pattern: frag, prefix: pref })
}

function onInput(event: unknown) {
  if (props.disabled) return
  const e = event as { detail?: { value?: string; cursor?: number } }
  const next = `${e?.detail?.value ?? ''}`
  const rawCursor = e?.detail?.cursor
  const cur = typeof rawCursor === 'number' && rawCursor >= 0 ? rawCursor : next.length
  value.value = next
  emit('updateValue', next)
  detectMention(next, cur)
}

function pickOption(item: MentionOption) {
  if (props.disabled || item.disabled || tokenStart.value < 0) return
  const pref = activePrefix.value
  const sep = props.separator || ' '
  const current = value.value || ''
  const head = current.slice(0, tokenStart.value)
  const tail = current.slice(cursorEnd.value)
  const next = `${head}${pref}${item.value}${sep}${tail}`
  value.value = next
  tokenStart.value = -1
  emit('select', item)
  emit('updateValue', next)
  closePanel()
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

function onClear() {
  if (props.disabled) return
  value.value = ''
  tokenStart.value = -1
  emit('updateValue', '')
  closePanel()
}

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-mention {
  position: relative;
  width: 100%;
}
.fmp-ui-mention__control {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: var(--fmp-ui-surface, #ffffff);
  transition:
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-mention__control--textarea {
  align-items: flex-start;
  padding: 8px 12px;
}
.fmp-ui-mention__control--focused {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.16);
}
.fmp-ui-mention__control--disabled {
  opacity: 0.55;
  background: rgb(250, 250, 252);
}
.fmp-ui-mention__input {
  flex: 1;
  min-width: 0;
  height: 34px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
}
.fmp-ui-mention__textarea {
  width: 100%;
  height: 76px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  line-height: 1.5;
}
.fmp-ui-mention__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-left: 6px;
  border-radius: 50%;
  background: rgba(142, 148, 156, 0.16);
}
.fmp-ui-mention__clear--pressed {
  background: rgba(142, 148, 156, 0.28);
}
.fmp-ui-mention__clear-icon {
  color: rgb(96, 102, 110);
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-mention__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 949;
  background: transparent;
}
.fmp-ui-mention__dropdown {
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
  animation: fmp-ui-mention-in 0.18s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
.fmp-ui-mention__dropdown--closing {
  animation: fmp-ui-mention-out 0.15s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-mention__scroll {
  max-height: 184px;
}
.fmp-ui-mention__option {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 10px;
  padding: 8px 12px;
}
.fmp-ui-mention__option--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-mention__option--disabled {
  opacity: 0.45;
}
.fmp-ui-mention__avatar {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: rgba(24, 160, 88, 0.14);
}
.fmp-ui-mention__avatar-text {
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 12px;
  font-weight: 600;
}
.fmp-ui-mention__meta {
  display: flex;
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.fmp-ui-mention__label {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
  font-weight: 500;
}
.fmp-ui-mention__handle {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
@keyframes fmp-ui-mention-in {
  0% { opacity: 0; transform: translateY(-4px) scale(0.98); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes fmp-ui-mention-out {
  0% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
</style>
