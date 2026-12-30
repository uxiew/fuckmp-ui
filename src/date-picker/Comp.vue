<template fmp-mode="native">
  <view class="fmp-ui-date-picker-root">
    <view class="fmp-ui-date-picker" :class="[
      'fmp-ui-date-picker--' + mergedSize,
      {
        'fmp-ui-date-picker--open': show && !isDisabled,
        'fmp-ui-date-picker--disabled': isDisabled,
        'fmp-ui-date-picker--success': mergedStatus === 'success',
        'fmp-ui-date-picker--warning': mergedStatus === 'warning',
        'fmp-ui-date-picker--error': mergedStatus === 'error'
      }
    ]" @tap="openSheet">
      <text class="fmp-ui-date-picker__label" :class="{ 'fmp-ui-date-picker__label--placeholder': !hasValue }">
        {{ displayLabel }}
      </text>
      <view class="fmp-ui-date-picker__suffix">
        <button v-if="showClear" class="fmp-ui-date-picker__clear" aria-label="清空日期" @tap.stop="clearValue">
          <text class="fmp-ui-date-picker__clear-icon">×</text>
        </button>
        <view v-else class="fmp-ui-date-picker__arrow" :class="{ 'fmp-ui-date-picker__arrow--open': show }" />
      </view>
    </view>

    <page-container :show="show" :duration="240" position="bottom" :round="true" :overlay="true"
      :close-on-slide-down="true" custom-style="background: transparent;"
      @clickoverlay="closeSheet" @afterleave="onSheetLeave">
      <view class="fmp-ui-date-picker-sheet" @tap.stop="noop">
        <view class="fmp-ui-date-picker-sheet__header">
          <button class="fmp-ui-date-picker-sheet__cancel" @tap.stop="closeSheet">取消</button>
          <text class="fmp-ui-date-picker-sheet__title">{{ sheetTitle }}</text>
          <button class="fmp-ui-date-picker-sheet__confirm" @tap.stop="confirmSelection">确定</button>
        </view>
        <picker-view v-model="pickerIndices" class="fmp-ui-date-picker-sheet__wheel" indicator-style="height: 40px;">
          <picker-view-column>
            <view v-for="y in yearColumns" :key="y" class="fmp-ui-date-picker-sheet__item">
              <text>{{ y }}年</text>
            </view>
          </picker-view-column>
          <picker-view-column v-if="showMonthColumn">
            <view v-for="m in monthColumns" :key="m" class="fmp-ui-date-picker-sheet__item">
              <text>{{ m }}月</text>
            </view>
          </picker-view-column>
          <picker-view-column v-if="showDayColumn">
            <view v-for="d in dayColumns" :key="d" class="fmp-ui-date-picker-sheet__item">
              <text>{{ d }}日</text>
            </view>
          </picker-view-column>
        </picker-view>
      </view>
    </page-container>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { DatePickerProps, DatePickerSize } from './types'

defineOptions({ name: 'NDatePicker' })

const props = withDefaults(defineProps<DatePickerProps>(), {
  type: 'date',
  minYear: 2000,
  maxYear: 2035,
  placeholder: '请选择日期',
  title: '',
  clearable: false,
  disabled: false
})

const value = defineModel<string | null>('value', { default: null })
const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{
  confirm: [val: string]
  clear: []
  change: [val: string | null]
}>()

const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))
const mergedSize = computed<DatePickerSize>(() => props.size || (formItem ? formItem.size.value : 'medium') || 'medium')
const mergedStatus = computed(() => props.status || (formItem ? formItem.status.value : ''))

const pickerIndices = ref<number[]>([26, 0, 0])

const startYear = computed(() => Math.min(props.minYear || 2000, props.maxYear || 2035))
const endYear = computed(() => Math.max(props.minYear || 2000, props.maxYear || 2035))

const yearColumns = computed(() => {
  const list: string[] = []
  for (let y = startYear.value; y <= endYear.value; y++) {
    list.push(String(y))
  }
  return list
})

const monthColumns = computed(() => {
  const list: string[] = []
  for (let m = 1; m <= 12; m++) {
    list.push(m < 10 ? `0${m}` : String(m))
  }
  return list
})

const showMonthColumn = computed(() => props.type !== 'year')
const showDayColumn = computed(() => (props.type || 'date') === 'date')

function calcDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
    return leap ? 29 : 28
  }
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30
  return 31
}

const dayColumns = computed(() => {
  const years = yearColumns.value
  const yIdx = Math.min(Math.max(0, pickerIndices.value[0] ?? 0), Math.max(0, years.length - 1))
  const mIdx = Math.min(Math.max(0, pickerIndices.value[1] ?? 0), 11)
  const yearNum = Number(years[yIdx] ?? startYear.value)
  const monthNum = mIdx + 1
  const total =
    monthNum === 2
      ? (yearNum % 4 === 0 && yearNum % 100 !== 0) || yearNum % 400 === 0
        ? 29
        : 28
      : monthNum === 4 || monthNum === 6 || monthNum === 9 || monthNum === 11
        ? 30
        : 31
  const list: string[] = []
  for (let d = 1; d <= total; d++) {
    list.push(d < 10 ? `0${d}` : String(d))
  }
  return list
})

const hasValue = computed(() => Boolean(value.value && value.value.trim()))
const displayLabel = computed(() => (hasValue.value ? String(value.value) : props.placeholder || '请选择日期'))
const showClear = computed(() => props.clearable && !isDisabled.value && hasValue.value)
const sheetTitle = computed(() => props.title || props.placeholder || '选择日期')

function syncIndicesFromValue() {
  const raw = value.value ? value.value.trim() : ''
  const parts = raw ? raw.split('-') : []
  const years = yearColumns.value
  const fallbackYearIdx = Math.max(0, years.indexOf('2026'))
  const parsedY = parts[0] ? years.indexOf(parts[0]) : -1
  const yIdx = parsedY >= 0 ? parsedY : fallbackYearIdx
  const mNum = parts[1] ? parseInt(parts[1], 10) : 1
  const mIdx = Number.isFinite(mNum) ? Math.min(11, Math.max(0, mNum - 1)) : 0
  const maxDays = calcDaysInMonth(Number(years[yIdx] ?? startYear.value), mIdx + 1)
  const dNum = parts[2] ? parseInt(parts[2], 10) : 1
  const dIdx = Number.isFinite(dNum) ? Math.min(maxDays - 1, Math.max(0, dNum - 1)) : 0
  if (props.type === 'year') {
    pickerIndices.value = [yIdx]
  } else if (props.type === 'year-month') {
    pickerIndices.value = [yIdx, mIdx]
  } else {
    pickerIndices.value = [yIdx, mIdx, dIdx]
  }
}

function formatCurrentIndices(): string {
  const years = yearColumns.value
  const months = monthColumns.value
  const yIdx = Math.min(Math.max(0, pickerIndices.value[0] ?? 0), Math.max(0, years.length - 1))
  const yearStr = years[yIdx] ?? String(startYear.value)
  if (props.type === 'year') return yearStr
  const mIdx = Math.min(Math.max(0, pickerIndices.value[1] ?? 0), 11)
  const monthStr = months[mIdx] ?? '01'
  if (props.type === 'year-month') return `${yearStr}-${monthStr}`
  const maxDays = calcDaysInMonth(Number(yearStr), mIdx + 1)
  const dIdx = Math.min(Math.max(0, pickerIndices.value[2] ?? 0), maxDays - 1)
  const dayNum = dIdx + 1
  const dayStr = dayNum < 10 ? `0${dayNum}` : String(dayNum)
  return `${yearStr}-${monthStr}-${dayStr}`
}

function noop() {}

function openSheet() {
  if (isDisabled.value) return
  syncIndicesFromValue()
  show.value = true
}

function closeSheet() {
  show.value = false
}

function onSheetLeave() {
  if (formItem) formItem.notifyBlur()
}

function confirmSelection() {
  if (isDisabled.value) return
  const nextVal = formatCurrentIndices()
  value.value = nextVal
  show.value = false
  emit('confirm', nextVal)
  emit('change', nextVal)
  if (formItem) formItem.notifyChange()
}

function clearValue() {
  if (!showClear.value) return
  value.value = null
  emit('clear')
  emit('change', null)
  if (formItem) formItem.notifyChange()
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-date-picker-root { width: 100%; }
.fmp-ui-date-picker {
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
.fmp-ui-date-picker--small { min-height: 28px; padding: 0 10px; }
.fmp-ui-date-picker--large { min-height: 40px; padding: 0 14px; }
.fmp-ui-date-picker--open {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.2);
}
.fmp-ui-date-picker--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-date-picker--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-date-picker--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-date-picker--disabled { background: rgb(250, 250, 252); opacity: 0.7; }
.fmp-ui-date-picker__label {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition: color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-date-picker--small .fmp-ui-date-picker__label { font-size: 13px; }
.fmp-ui-date-picker--large .fmp-ui-date-picker__label { font-size: 15px; }
.fmp-ui-date-picker__label--placeholder { color: rgb(194, 194, 194); }
.fmp-ui-date-picker__suffix { display: flex; align-items: center; margin-left: 8px; }
.fmp-ui-date-picker__arrow {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid rgb(118, 124, 130);
  border-bottom: 1.5px solid rgb(118, 124, 130);
  transform: rotate(45deg);
  transition: transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-date-picker__arrow--open { transform: rotate(225deg); }
.fmp-ui-date-picker__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  background: transparent;
}
.fmp-ui-date-picker__clear::after { border: 0; }
.fmp-ui-date-picker__clear-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgb(194, 194, 194);
  color: #fff;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
}
.fmp-ui-date-picker-sheet {
  box-sizing: border-box;
  width: 100%;
  padding-bottom: 20px;
  border-radius: 14px 14px 0 0;
  background: var(--fmp-ui-surface, #fff);
}
.fmp-ui-date-picker-sheet__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-date-picker-sheet__title { font-size: 15px; font-weight: 600; color: rgb(31, 34, 37); }
.fmp-ui-date-picker-sheet__cancel,
.fmp-ui-date-picker-sheet__confirm {
  margin: 0;
  padding: 4px 10px;
  background: transparent;
  font-size: 14px;
  line-height: 1.2;
}
.fmp-ui-date-picker-sheet__cancel { color: rgb(118, 124, 130); }
.fmp-ui-date-picker-sheet__confirm { color: var(--fmp-ui-primary-color, #18a058); font-weight: 600; }
.fmp-ui-date-picker-sheet__cancel::after,
.fmp-ui-date-picker-sheet__confirm::after { border: 0; }
.fmp-ui-date-picker-sheet__wheel { width: 100%; height: 220px; }
.fmp-ui-date-picker-sheet__item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  font-size: 15px;
  color: rgb(31, 34, 37);
}
</style>
