<template fmp-mode="native">
  <view class="fmp-ui-cascader-root">
    <view class="fmp-ui-cascader" :class="[
      'fmp-ui-cascader--' + mergedSize,
      {
        'fmp-ui-cascader--open': show && !isDisabled,
        'fmp-ui-cascader--disabled': isDisabled,
        'fmp-ui-cascader--success': mergedStatus === 'success',
        'fmp-ui-cascader--warning': mergedStatus === 'warning',
        'fmp-ui-cascader--error': mergedStatus === 'error'
      }
    ]" @tap="openSheet">
      <text class="fmp-ui-cascader__label" :class="{ 'fmp-ui-cascader__label--placeholder': !hasSelection }">
        {{ hasSelection ? (props.checkStrategy === 'child' ? leafLabel : selectedLabels.join(separatorText)) : placeholderText }}
      </text>
      <view class="fmp-ui-cascader__suffix">
        <button v-if="showClear" class="fmp-ui-cascader__clear" aria-label="清空级联选择" @tap.stop="clearValue">
          <text class="fmp-ui-cascader__clear-icon">×</text>
        </button>
        <view v-else class="fmp-ui-cascader__arrow" :class="{ 'fmp-ui-cascader__arrow--open': show }" />
      </view>
    </view>

    <page-container :show="show" :duration="240" position="bottom" :round="true" :overlay="true"
      :close-on-slide-down="true" custom-style="background: transparent;"
      @clickoverlay="closeSheet" @afterleave="onSheetLeave">
      <view class="fmp-ui-cascader-sheet" @tap.stop="noop">
        <view class="fmp-ui-cascader-sheet__header">
          <text class="fmp-ui-cascader-sheet__title">{{ sheetTitle }}</text>
          <button class="fmp-ui-cascader-sheet__close" @tap.stop="closeSheet">关闭</button>
        </view>
        <view class="fmp-ui-cascader-sheet__tabs">
          <view v-for="tab in breadcrumbTabs" :key="tab.level" class="fmp-ui-cascader-sheet__tab"
            :class="{ 'fmp-ui-cascader-sheet__tab--active': tab.active }"
            @tap="switchLevel(tab.level)">
            <text>{{ tab.label }}</text>
          </view>
        </view>
        <scroll-view scroll-y class="fmp-ui-cascader-sheet__list">
          <view v-if="currentOptions.length === 0" class="fmp-ui-cascader-sheet__empty">
            <text>暂无子级选项</text>
          </view>
          <view v-for="item in currentOptions" :key="item.value" class="fmp-ui-cascader-sheet__option"
            :class="{
              'fmp-ui-cascader-sheet__option--selected': item.selected,
              'fmp-ui-cascader-sheet__option--disabled': item.disabled
            }"
            @tap="selectNode(item.value)">
            <text class="fmp-ui-cascader-sheet__option-label">{{ item.label }}</text>
            <text v-if="item.hasChildren" class="fmp-ui-cascader-sheet__chevron">›</text>
            <text v-else-if="item.selected" class="fmp-ui-cascader-sheet__check">✓</text>
          </view>
        </scroll-view>
      </view>
    </page-container>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { CascaderOption, CascaderProps, CascaderSize, CascaderValue } from './types'

defineOptions({ name: 'NCascader' })

const props = withDefaults(defineProps<CascaderProps>(), {
  options: () => [],
  placeholder: '请选择',
  title: '',
  separator: ' / ',
  checkStrategy: 'all',
  clearable: false,
  disabled: false
})

const value = defineModel<CascaderValue | null>('value', { default: null })
const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{
  clear: []
  change: [payload: { value: CascaderValue | null; pathValues: CascaderValue[] }]
}>()

const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))
const mergedSize = computed<CascaderSize>(() => props.size || (formItem ? formItem.size.value : 'medium') || 'medium')
const mergedStatus = computed(() => props.status || (formItem ? formItem.status.value : ''))
const placeholderText = computed(() => props.placeholder || '请选择')
const separatorText = computed(() => props.separator || ' / ')
const sheetTitle = computed(() => props.title || placeholderText.value)

const draftPath = ref<CascaderValue[]>([])
const activeLevel = ref(0)

const resolvedNodes = computed(() => {
  const target = value.value
  const roots = props.options ?? []
  if (target === null || target === undefined || target === '') return []
  const stack: Array<{ nodes: CascaderOption[]; index: number; trail: CascaderOption[] }> = [
    { nodes: roots, index: 0, trail: [] }
  ]
  while (stack.length > 0) {
    const frame = stack[stack.length - 1]!
    if (frame.index >= frame.nodes.length) {
      stack.pop()
      continue
    }
    const node = frame.nodes[frame.index]!
    frame.index += 1
    const nextTrail = [...frame.trail, node]
    if (node.value === target) return nextTrail
    if (node.children && node.children.length > 0) {
      stack.push({ nodes: node.children, index: 0, trail: nextTrail })
    }
  }
  return []
})
const hasSelection = computed(() => resolvedNodes.value.length > 0)
const selectedLabels = computed(() => resolvedNodes.value.map(node => node.label))
const leafLabel = computed(() => selectedLabels.value[selectedLabels.value.length - 1] ?? '')
const showClear = computed(() => props.clearable && !isDisabled.value && hasSelection.value)

function getOptionsAtLevel(level: number, pathValues: CascaderValue[]): CascaderOption[] {
  let current = props.options ?? []
  for (let i = 0; i < level; i++) {
    const pickedVal = pathValues[i]
    const matched = current.find(item => item.value === pickedVal)
    if (!matched || !matched.children) return []
    current = matched.children
  }
  return current
}

const breadcrumbTabs = computed(() => {
  const tabs: Array<{ level: number; label: string; active: boolean }> = []
  let current = props.options ?? []
  for (let level = 0; level <= draftPath.value.length; level++) {
    const pickedVal = draftPath.value[level]
    const matched = pickedVal !== undefined ? current.find(item => item.value === pickedVal) : undefined
    if (matched) {
      tabs.push({ level, label: matched.label, active: activeLevel.value === level })
      if (matched.children && matched.children.length > 0) {
        current = matched.children
      } else {
        break
      }
    } else {
      tabs.push({ level, label: '请选择', active: activeLevel.value === level })
      break
    }
  }
  return tabs
})

const currentOptions = computed(() => {
  let list = props.options ?? []
  for (let i = 0; i < activeLevel.value; i++) {
    const pickedVal = draftPath.value[i]
    const matched = list.find(item => item.value === pickedVal)
    if (!matched || !matched.children) {
      list = []
      break
    }
    list = matched.children
  }
  const pickedAtLevel = draftPath.value[activeLevel.value]
  return list.map(opt => ({
    label: opt.label,
    value: opt.value,
    disabled: Boolean(opt.disabled),
    hasChildren: Boolean(opt.children && opt.children.length > 0),
    selected: opt.value === pickedAtLevel
  }))
})

function noop() {}

function openSheet() {
  if (isDisabled.value) return
  const initialPath = resolvedNodes.value.map(node => node.value)
  draftPath.value = initialPath
  activeLevel.value = initialPath.length > 0 ? initialPath.length - 1 : 0
  show.value = true
}

function closeSheet() {
  show.value = false
}

function onSheetLeave() {
  if (formItem) formItem.notifyBlur()
}

function switchLevel(level: number) {
  if (level >= 0 && level <= draftPath.value.length) {
    activeLevel.value = level
  }
}

function selectNode(targetVal: CascaderValue) {
  if (isDisabled.value) return
  const level = activeLevel.value
  const list = getOptionsAtLevel(level, draftPath.value)
  const matched = list.find(item => item.value === targetVal)
  if (!matched || matched.disabled) return

  const nextPath = draftPath.value.slice(0, level)
  nextPath.push(matched.value)
  draftPath.value = nextPath

  if (matched.children && matched.children.length > 0) {
    activeLevel.value = level + 1
  } else {
    value.value = matched.value
    show.value = false
    emit('change', { value: matched.value, pathValues: nextPath })
    if (formItem) formItem.notifyChange()
  }
}

function clearValue() {
  if (!showClear.value) return
  draftPath.value = []
  activeLevel.value = 0
  value.value = null
  emit('clear')
  emit('change', { value: null, pathValues: [] })
  if (formItem) formItem.notifyChange()
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-cascader-root { width: 100%; }
.fmp-ui-cascader {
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
.fmp-ui-cascader--small { min-height: 28px; padding: 0 10px; }
.fmp-ui-cascader--large { min-height: 40px; padding: 0 14px; }
.fmp-ui-cascader--open {
  border-color: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.2);
}
.fmp-ui-cascader--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-cascader--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-cascader--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-cascader--disabled { background: rgb(250, 250, 252); opacity: 0.7; }
.fmp-ui-cascader__label {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition: color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-cascader--small .fmp-ui-cascader__label { font-size: 13px; }
.fmp-ui-cascader--large .fmp-ui-cascader__label { font-size: 15px; }
.fmp-ui-cascader__label--placeholder { color: rgb(194, 194, 194); }
.fmp-ui-cascader__suffix { display: flex; align-items: center; margin-left: 8px; }
.fmp-ui-cascader__arrow {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid rgb(118, 124, 130);
  border-bottom: 1.5px solid rgb(118, 124, 130);
  transform: rotate(45deg);
  transition: transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-cascader__arrow--open { transform: rotate(225deg); }
.fmp-ui-cascader__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  background: transparent;
}
.fmp-ui-cascader__clear::after { border: 0; }
.fmp-ui-cascader__clear-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgb(194, 194, 194);
  color: #fff;
  font-size: 12px;
  line-height: 16px;
  text-align: center;
}
.fmp-ui-cascader-sheet {
  box-sizing: border-box;
  width: 100%;
  padding-bottom: 20px;
  border-radius: 14px 14px 0 0;
  background: var(--fmp-ui-surface, #fff);
}
.fmp-ui-cascader-sheet__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px 10px;
}
.fmp-ui-cascader-sheet__title { font-size: 15px; font-weight: 600; color: rgb(31, 34, 37); }
.fmp-ui-cascader-sheet__close {
  margin: 0;
  padding: 4px 10px;
  background: transparent;
  color: rgb(118, 124, 130);
  font-size: 14px;
  line-height: 1.2;
}
.fmp-ui-cascader-sheet__close::after { border: 0; }
.fmp-ui-cascader-sheet__tabs {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  padding: 0 16px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-cascader-sheet__tab {
  margin-right: 18px;
  padding: 8px 0 10px;
  border-bottom: 2px solid transparent;
  font-size: 14px;
  color: rgb(118, 124, 130);
  transition:
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-cascader-sheet__tab--active {
  border-bottom-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-cascader-sheet__list { max-height: 260px; }
.fmp-ui-cascader-sheet__empty {
  padding: 24px 16px;
  text-align: center;
  font-size: 13px;
  color: rgb(158, 164, 170);
}
.fmp-ui-cascader-sheet__option {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 13px 16px;
  border-bottom: 1px solid rgba(239, 239, 245, 0.7);
}
.fmp-ui-cascader-sheet__option--selected {
  background: rgba(24, 160, 88, 0.08);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-cascader-sheet__option--disabled { opacity: 0.42; }
.fmp-ui-cascader-sheet__option-label { font-size: 14px; }
.fmp-ui-cascader-sheet__chevron { font-size: 16px; color: rgb(158, 164, 170); }
.fmp-ui-cascader-sheet__check {
  font-size: 15px;
  font-weight: 600;
  color: var(--fmp-ui-primary-color, #18a058);
}
</style>
