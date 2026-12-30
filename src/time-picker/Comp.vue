<template fmp-mode="native">
  <view class="fmp-ui-time-picker-root">
    <view class="fmp-ui-time-picker" :class="[
      'fmp-ui-time-picker--' + mergedSize,
      {
        'fmp-ui-time-picker--open': show && !isDisabled,
        'fmp-ui-time-picker--disabled': isDisabled,
        'fmp-ui-time-picker--success': mergedStatus === 'success',
        'fmp-ui-time-picker--warning': mergedStatus === 'warning',
        'fmp-ui-time-picker--error': mergedStatus === 'error'
      }
    ]" @tap="openSheet">
      <text class="fmp-ui-time-picker__label" :class="{ 'fmp-ui-time-picker__label--placeholder': !hasValue }">
        {{ displayLabel }}
      </text>
      <view class="fmp-ui-time-picker__suffix">
        <button v-if="showClear" class="fmp-ui-time-picker__clear" aria-label="清空时间" @tap.stop="clearValue">
          <text class="fmp-ui-time-picker__clear-icon">×</text>
        </button>
        <view v-else class="fmp-ui-time-picker__arrow" :class="{ 'fmp-ui-time-picker__arrow--open': show }" />
      </view>
    </view>

    <page-container :show="show" :duration="240" position="bottom" :round="true" :overlay="true"
      :close-on-slide-down="true" custom-style="background: transparent;"
      @clickoverlay="closeSheet" @afterleave="onSheetLeave">
      <view class="fmp-ui-time-picker-sheet" @tap.stop="noop">
        <view class="fmp-ui-time-picker-sheet__header">
          <button class="fmp-ui-time-picker-sheet__cancel" @tap.stop="closeSheet">取消</button>
          <text class="fmp-ui-time-picker-sheet__title">{{ sheetTitle }}</text>
          <button class="fmp-ui-time-picker-sheet__confirm" @tap.stop="confirmSelection">确定</button>
        </view>
        <picker-view v-model="pickerIndices" class="fmp-ui-time-picker-sheet__wheel" indicator-style="height: 40px;">
          <picker-view-column>
            <view v-for="h in hourColumns" :key="h" class="fmp-ui-time-picker-sheet__item">
              <text>{{ h }}时</text>
            </view>
          </picker-view-column>
          <picker-view-column>
            <view v-for="m in minuteColumns" :key="m" class="fmp-ui-time-picker-sheet__item">
              <text>{{ m }}分</text>
            </view>
          </picker-view-column>
          <picker-view-column v-if="props.showSeconds">
            <view v-for="s in secondColumns" :key="s" class="fmp-ui-time-picker-sheet__item">
              <text>{{ s }}秒</text>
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
import type { TimePickerProps, TimePickerSize } from './types'

defineOptions({ name: 'NTimePicker' })

const props = withDefaults(defineProps<TimePickerProps>(), {
  showSeconds: false,
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
  placeholder: '请选择时间',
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
const mergedSize = computed<TimePickerSize>(() => props.size || (formItem ? formItem.size.value : 'medium') || 'medium')
const mergedStatus = computed(() => props.status || (formItem ? formItem.status.value : ''))

const pickerIndices = ref<number[]>([9, 0, 0])

const hourColumns = computed(() => {
  const step = Math.max(1, Math.floor(props.hourStep || 1))
  const list: string[] = []
  for (let v = 0; v < 24; v += step) {
    list.push(v < 10 ? `0${v}` : String(v))
  }
  return list
})

const minuteColumns = computed(() => {
  const step = Math.max(1, Math.floor(props.minuteStep || 1))
  const list: string[] = []
  for (let v = 0; v < 60; v += step) {
    list.push(v < 10 ? `0${v}` : String(v))
  }
  return list
})

const secondColumns = computed(() => {
  const step = Math.max(1, Math.floor(props.secondStep || 1))
  const list: string[] = []
  for (let v = 0; v < 60; v += step) {
    list.push(v < 10 ? `0${v}` : String(v))
  }
  return list
})

const hasValue = computed(() => Boolean(value.value && value.value.trim()))
const displayLabel = computed(() => (hasValue.value ? String(value.value) : props.placeholder || '请选择时间'))
const showClear = computed(() => props.clearable && !isDisabled.value && hasValue.value)
const sheetTitle = computed(() => props.title || props.placeholder || '选择时间')

function syncIndicesFromValue() {
  const raw = value.value ? value.value.trim() : ''
  const parts = raw ? raw.split(':') : []
  const hIdx = Math.max(0, parts[0] ? hourColumns.value.indexOf(parts[0]) : 0)
  const mIdx = Math.max(0, parts[1] ? minuteColumns.value.indexOf(parts[1]) : 0)
  const sIdx = Math.max(0, parts[2] ? secondColumns.value.indexOf(parts[2]) : 0)
  pickerIndices.value = props.showSeconds ? [hIdx, mIdx, sIdx] : [hIdx, mIdx]
}

function formatCurrentIndices(): string {
  const hours = hourColumns.value
  const minutes = minuteColumns.value
  const seconds = secondColumns.value
  const hStr = hours[Math.min(Math.max(0, pickerIndices.value[0] ?? 0), Math.max(0, hours.length - 1))] ?? '00'
  const mStr = minutes[Math.min(Math.max(0, pickerIndices.value[1] ?? 0), Math.max(0, minutes.length - 1))] ?? '00'
  if (!props.showSeconds) return `${hStr}:${mStr}`
  const sStr = seconds[Math.min(Math.max(0, pickerIndices.value[2] ?? 0), Math.max(0, seconds.length - 1))] ?? '00'
  return `${hStr}:${mStr}:${sStr}`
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
.fmp-ui-time-picker-root { width: 100%; }
.fmp-ui-time-picker {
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
.fmp-ui-time-picker--small { min-height: 28px; padding: 0 10px; }
.fmp-ui-time-picker--large { min-height: 40px; padding: 0 14px; }
.fmp-ui-time-picker--open {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.2);
}
.fmp-ui-time-picker--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-time-picker--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-time-picker--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-time-picker--disabled { background: rgb(250, 250, 252); opacity: 0.7; }
.fmp-ui-time-picker__label {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition: color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-time-picker--small .fmp-ui-time-picker__label { font-size: 13px; }
.fmp-ui-time-picker--large .fmp-ui-time-picker__label { font-size: 15px; }
.fmp-ui-time-picker__label--placeholder { color: rgb(194, 194, 194); }
.fmp-ui-time-picker__suffix { display: flex; align-items: center; margin-left: 8px; }
.fmp-ui-time-picker__arrow {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid rgb(118, 124, 130);
  border-bottom: 1.5px solid rgb(118, 124, 130);
  transform: rotate(45deg);
  transition: transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-time-picker__arrow--open { transform: rotate(225deg); }
.fmp-ui-time-picker__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  background: transparent;
}
.fmp-ui-time-picker__clear::after { border: 0; }
.fmp-ui-time-picker__clear-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgb(194, 194, 194);
  color: #fff;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
}
.fmp-ui-time-picker-sheet {
  box-sizing: border-box;
  width: 100%;
  padding-bottom: 20px;
  border-radius: 14px 14px 0 0;
  background: var(--fmp-ui-surface, #fff);
}
.fmp-ui-time-picker-sheet__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-time-picker-sheet__title { font-size: 15px; font-weight: 600; color: rgb(31, 34, 37); }
.fmp-ui-time-picker-sheet__cancel,
.fmp-ui-time-picker-sheet__confirm {
  margin: 0;
  padding: 4px 10px;
  background: transparent;
  font-size: 14px;
  line-height: 1.2;
}
.fmp-ui-time-picker-sheet__cancel { color: rgb(118, 124, 130); }
.fmp-ui-time-picker-sheet__confirm { color: var(--fmp-ui-primary-color, #18a058); font-weight: 600; }
.fmp-ui-time-picker-sheet__cancel::after,
.fmp-ui-time-picker-sheet__confirm::after { border: 0; }
.fmp-ui-time-picker-sheet__wheel { width: 100%; height: 220px; }
.fmp-ui-time-picker-sheet__item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  font-size: 15px;
  color: rgb(31, 34, 37);
}
</style>
