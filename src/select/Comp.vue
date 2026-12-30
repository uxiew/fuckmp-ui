<template fmp-mode="native">
  <view class="fmp-ui-select-root">
    <view class="fmp-ui-select" :class="[
      'fmp-ui-select--' + mergedSize,
      {
        'fmp-ui-select--open': show && !isDisabled,
        'fmp-ui-select--disabled': isDisabled,
        'fmp-ui-select--success': mergedStatus === 'success',
        'fmp-ui-select--warning': mergedStatus === 'warning',
        'fmp-ui-select--error': mergedStatus === 'error'
      }
    ]" @tap="openDropdown">
      <text class="fmp-ui-select__label" :class="{ 'fmp-ui-select__label--placeholder': !hasSelection }">
        {{ displayLabel }}
      </text>
      <view class="fmp-ui-select__suffix">
        <button v-if="showClear" class="fmp-ui-select__clear" aria-label="清空已选项" @tap.stop="clearSelection">
          <text class="fmp-ui-select__clear-icon">×</text>
        </button>
        <view v-else class="fmp-ui-select__arrow" :class="{ 'fmp-ui-select__arrow--open': show }" />
      </view>
    </view>

    <page-container :show="show" :duration="240" position="bottom" :round="true" :overlay="true"
      :close-on-slide-down="true" custom-style="background: transparent;"
      @clickoverlay="closeDropdown" @afterleave="onSheetLeave">
      <view class="fmp-ui-select-sheet" @tap.stop="noop">
        <view class="fmp-ui-select-sheet__header">
          <text class="fmp-ui-select-sheet__title">{{ sheetTitle }}</text>
          <button class="fmp-ui-select-sheet__done" @tap.stop="closeDropdown">
            {{ props.multiple ? '完成' : '关闭' }}
          </button>
        </view>
        <view v-if="props.filterable" class="fmp-ui-select-sheet__search">
          <input class="fmp-ui-select-sheet__search-input"
            :value="filterKeyword" placeholder="输入关键词筛选选项"
            @input="onFilterInput" />
          <text v-if="filterKeyword" class="fmp-ui-select-sheet__search-clear" @tap.stop="clearFilter">×</text>
        </view>
        <scroll-view scroll-y class="fmp-ui-select-sheet__list">
          <view v-if="filteredOptions.length === 0" class="fmp-ui-select-sheet__empty">
            <text>{{ props.emptyText }}</text>
          </view>
          <view v-for="item in filteredOptions" :key="item.value" class="fmp-ui-select-sheet__option"
            :class="{
              'fmp-ui-select-sheet__option--selected': item.selected,
              'fmp-ui-select-sheet__option--disabled': item.disabled
            }"
            @tap="chooseOption(item.value)">
            <text class="fmp-ui-select-sheet__option-label">{{ item.label }}</text>
            <text v-if="item.selected" class="fmp-ui-select-sheet__check">✓</text>
          </view>
        </scroll-view>
      </view>
    </page-container>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { SelectModelValue, SelectOption, SelectProps, SelectSize, SelectValue } from './types'

defineOptions({ name: 'NSelect' })

const props = withDefaults(defineProps<SelectProps>(), {
  options: () => [],
  defaultValue: null,
  placeholder: '请选择',
  disabled: false,
  clearable: false,
  multiple: false,
  filterable: false,
  maxTagCount: 0,
  emptyText: '暂无可选项',
  title: ''
})

const value = defineModel<SelectModelValue>('value', { default: null })
const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{
  clear: []
  change: [val: SelectModelValue]
  search: [query: string]
}>()

const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)
const filterKeyword = ref('')
const defaultApplied = ref(false)

watch(
  () => props.defaultValue,
  nextDefault => {
    const empty = value.value === null || value.value === undefined || (Array.isArray(value.value) && value.value.length === 0)
    if (!defaultApplied.value && empty && nextDefault !== null && nextDefault !== undefined) {
      defaultApplied.value = true
      value.value = nextDefault
    }
  },
  { immediate: true }
)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))
const mergedSize = computed<SelectSize>(() => props.size || (formItem ? formItem.size.value : 'medium') || 'medium')
const mergedStatus = computed(() => props.status || (formItem ? formItem.status.value : ''))

const selectedValues = computed<SelectValue[]>(() => {
  const current = value.value
  if (Array.isArray(current)) return current
  if (current === null || current === undefined || current === '') return []
  return [current]
})

const hasSelection = computed(() => selectedValues.value.length > 0)

const optionItems = computed(() => {
  const picked = selectedValues.value
  return (props.options ?? []).map((opt: SelectOption) => ({
    label: opt.label,
    value: opt.value,
    disabled: Boolean(opt.disabled),
    selected: picked.includes(opt.value)
  }))
})

const filteredOptions = computed(() => {
  const q = filterKeyword.value.trim().toLowerCase()
  if (!props.filterable || !q) return optionItems.value
  return optionItems.value.filter(
    item => item.label.toLowerCase().includes(q) || `${item.value}`.toLowerCase().includes(q)
  )
})

const displayLabel = computed(() => {
  const selected = optionItems.value.filter(item => item.selected)
  const labels = selected.length > 0
    ? selected.map(item => item.label)
    : selectedValues.value.map(item => `${item}`)
  if (labels.length === 0) return props.placeholder || '请选择'
  const cap = props.maxTagCount && props.maxTagCount > 0 ? Math.floor(props.maxTagCount) : 0
  if (props.multiple && cap > 0 && labels.length > cap) {
    return labels.slice(0, cap).join('、') + ` +${labels.length - cap}`
  }
  return labels.join('、')
})

const showClear = computed(() => props.clearable && !isDisabled.value && hasSelection.value)
const sheetTitle = computed(() => props.title || props.placeholder || '请选择')

function noop() {}

function openDropdown() {
  if (isDisabled.value) return
  filterKeyword.value = ''
  show.value = true
}

function closeDropdown() {
  show.value = false
}

function onSheetLeave() {
  filterKeyword.value = ''
  if (formItem) formItem.notifyBlur()
}

function onFilterInput(event: unknown) {
  const e = event as { detail?: { value?: string } }
  const next = typeof e?.detail?.value === 'string' ? e.detail.value : ''
  filterKeyword.value = next
  emit('search', next)
}

function clearFilter() {
  filterKeyword.value = ''
  emit('search', '')
}

function chooseOption(targetValue: SelectValue) {
  if (isDisabled.value) return
  const matched = (props.options ?? []).find(opt => opt.value === targetValue)
  if (matched?.disabled) return

  if (props.multiple) {
    const current = selectedValues.value.slice()
    const idx = current.indexOf(targetValue)
    if (idx >= 0) current.splice(idx, 1)
    else current.push(targetValue)
    value.value = current
    emit('change', current)
  } else {
    value.value = targetValue
    emit('change', targetValue)
    show.value = false
  }
  if (formItem) formItem.notifyChange()
}

function clearSelection() {
  if (!showClear.value) return
  const emptyVal: SelectModelValue = props.multiple ? [] : null
  value.value = emptyVal
  emit('clear')
  emit('change', emptyVal)
  if (formItem) formItem.notifyChange()
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-select-root { width: 100%; }
.fmp-ui-select {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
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
.fmp-ui-select--small { min-height: 28px; padding: 0 10px; }
.fmp-ui-select--large { min-height: 40px; padding: 0 14px; }
.fmp-ui-select--open {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.2);
}
.fmp-ui-select--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-select--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-select--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-select--disabled { background: rgb(250, 250, 252); opacity: 0.7; }
.fmp-ui-select__label {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition: color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-select--small .fmp-ui-select__label { font-size: 13px; }
.fmp-ui-select--large .fmp-ui-select__label { font-size: 15px; }
.fmp-ui-select__label--placeholder { color: rgb(194, 194, 194); }
.fmp-ui-select__suffix {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
}
.fmp-ui-select__arrow {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid rgb(118, 124, 130);
  border-bottom: 1.5px solid rgb(118, 124, 130);
  transform: rotate(45deg);
  transition: transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-select__arrow--open { transform: rotate(225deg); }
.fmp-ui-select__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  background: transparent;
}
.fmp-ui-select__clear::after { border: 0; }
.fmp-ui-select__clear-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgb(194, 194, 194);
  color: #fff;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
}
.fmp-ui-select-sheet {
  box-sizing: border-box;
  width: 100%;
  padding-bottom: 20px;
  border-radius: 14px 14px 0 0;
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-select-sheet__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-select-sheet__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-select-sheet__done {
  margin: 0;
  padding: 4px 10px;
  background: transparent;
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
}
.fmp-ui-select-sheet__done::after { border: 0; }
.fmp-ui-select-sheet__search {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 10px 16px 4px;
  padding: 0 10px;
  height: 32px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: var(--fmp-ui-surface-embedded, rgb(247, 247, 250));
}
.fmp-ui-select-sheet__search-input {
  flex: 1;
  height: 30px;
  font-size: 13px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-select-sheet__search-clear {
  padding: 2px 4px;
  color: rgb(142, 148, 156);
  font-size: 15px;
}
.fmp-ui-select-sheet__list { max-height: 260px; }
.fmp-ui-select-sheet__empty {
  padding: 24px 16px;
  text-align: center;
  font-size: 13px;
  color: rgb(158, 164, 170);
}
.fmp-ui-select-sheet__option {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 13px 16px;
  border-bottom: 1px solid rgba(239, 239, 245, 0.7);
}
.fmp-ui-select-sheet__option--selected {
  background: rgba(24, 160, 88, 0.08);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-select-sheet__option--disabled { opacity: 0.42; }
.fmp-ui-select-sheet__option-label { font-size: 14px; }
.fmp-ui-select-sheet__check {
  font-size: 15px;
  font-weight: 600;
  color: var(--fmp-ui-primary-color, #18a058);
}
</style>
