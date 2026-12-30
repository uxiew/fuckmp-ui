<template fmp-mode="native">
  <view class="fmp-ui-dynamic-input" :class="{ 'fmp-ui-dynamic-input--disabled': props.disabled }">
    <button
      v-if="rows.length === 0"
      class="fmp-ui-dynamic-input__empty-btn"
      :hover-class="props.disabled || !canCreate ? 'none' : 'fmp-ui-dynamic-input__empty-btn--pressed'"
      :disabled="props.disabled || !canCreate"
      @tap="createAt(0)"
    >
      <text>{{ props.createButtonText }}</text>
    </button>

    <view
      v-for="row in rows"
      :key="row.index"
      class="fmp-ui-dynamic-input__row"
    >
      <view v-if="props.preset === 'pair'" class="fmp-ui-dynamic-input__pair">
        <input
          class="fmp-ui-dynamic-input__field"
          :value="row.pairKey"
          :placeholder="props.keyPlaceholder"
          :disabled="props.disabled"
          :data-index="row.index"
          @input="onPairKeyInput"
        />
        <input
          class="fmp-ui-dynamic-input__field"
          :value="row.pairVal"
          :placeholder="props.valuePlaceholder"
          :disabled="props.disabled"
          :data-index="row.index"
          @input="onPairValInput"
        />
      </view>
      <input
        v-else
        class="fmp-ui-dynamic-input__field"
        :value="row.text"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :data-index="row.index"
        @input="onTextInput"
      />

      <view class="fmp-ui-dynamic-input__actions">
        <button
          class="fmp-ui-dynamic-input__btn"
          :hover-class="props.disabled || !canRemove ? 'none' : 'fmp-ui-dynamic-input__btn--pressed'"
          :disabled="props.disabled || !canRemove"
          @tap="removeAt(row.index)"
        >−</button>
        <button
          class="fmp-ui-dynamic-input__btn"
          :hover-class="props.disabled || !canCreate ? 'none' : 'fmp-ui-dynamic-input__btn--pressed'"
          :disabled="props.disabled || !canCreate"
          @tap="createAt(row.index + 1)"
        >+</button>
        <button
          v-if="props.showSortButton"
          class="fmp-ui-dynamic-input__btn"
          :hover-class="props.disabled || row.index === 0 ? 'none' : 'fmp-ui-dynamic-input__btn--pressed'"
          :disabled="props.disabled || row.index === 0"
          @tap="moveRow(row.index, row.index - 1)"
        >↑</button>
        <button
          v-if="props.showSortButton"
          class="fmp-ui-dynamic-input__btn"
          :hover-class="props.disabled || row.isLast ? 'none' : 'fmp-ui-dynamic-input__btn--pressed'"
          :disabled="props.disabled || row.isLast"
          @tap="moveRow(row.index, row.index + 1)"
        >↓</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { DynamicInputItem, DynamicInputPair, DynamicInputProps } from './types'

interface DynamicRowView {
  index: number
  isLast: boolean
  text: string
  pairKey: string
  pairVal: string
}

defineOptions({ name: 'NDynamicInput' })

const props = withDefaults(defineProps<DynamicInputProps>(), {
  preset: 'input',
  min: 0,
  max: 0,
  placeholder: '请输入',
  keyPlaceholder: '键名',
  valuePlaceholder: '键值',
  showSortButton: false,
  disabled: false,
  createButtonText: '+ 添加一项'
})

const value = defineModel<DynamicInputItem[]>('value', { default: () => [] })

const emit = defineEmits<{
  create: [index: number]
  remove: [index: number]
  move: [payload: { from: number; to: number }]
  updateValue: [items: DynamicInputItem[]]
}>()

const rows = ref<DynamicRowView[]>([])

watch(
  () => [value.value, props.preset],
  () => {
    const src = Array.isArray(value.value) ? value.value : []
    const next: DynamicRowView[] = []
    for (let i = 0; i < src.length; i += 1) {
      const item = src[i]
      if (item && typeof item === 'object') {
        const pair = item as DynamicInputPair
        next.push({
          index: i,
          isLast: i === src.length - 1,
          text: pair.value || '',
          pairKey: pair.key || '',
          pairVal: pair.value || ''
        })
      } else {
        const str = typeof item === 'string' ? item : ''
        next.push({
          index: i,
          isLast: i === src.length - 1,
          text: str,
          pairKey: '',
          pairVal: str
        })
      }
    }
    rows.value = next
  },
  { immediate: true }
)

const canCreate = computed(() => {
  const maxCount = Math.floor(props.max || 0)
  const len = rows.value.length
  return maxCount <= 0 || len < maxCount
})

const canRemove = computed(() => {
  const minCount = Math.max(0, Math.floor(props.min || 0))
  return rows.value.length > minCount
})

function cloneItems(): DynamicInputItem[] {
  const src = Array.isArray(value.value) ? value.value : []
  return src.map(item =>
    item && typeof item === 'object'
      ? { key: (item as DynamicInputPair).key || '', value: (item as DynamicInputPair).value || '' }
      : `${item ?? ''}`
  )
}

function createAt(index: number) {
  if (props.disabled || !canCreate.value) return
  const list = cloneItems()
  const fresh: DynamicInputItem = props.preset === 'pair' ? { key: '', value: '' } : ''
  const target = Math.max(0, Math.min(index, list.length))
  list.splice(target, 0, fresh)
  value.value = list
  emit('create', target)
  emit('updateValue', list)
}

function removeAt(index: number) {
  if (props.disabled || !canRemove.value) return
  const list = cloneItems()
  if (index < 0 || index >= list.length) return
  list.splice(index, 1)
  value.value = list
  emit('remove', index)
  emit('updateValue', list)
}

function moveRow(from: number, to: number) {
  if (props.disabled) return
  const list = cloneItems()
  if (from < 0 || from >= list.length || to < 0 || to >= list.length) return
  const picked = list[from]
  if (picked === undefined) return
  list.splice(from, 1)
  list.splice(to, 0, picked)
  value.value = list
  emit('move', { from, to })
  emit('updateValue', list)
}

interface WechatDatasetInputEvent {
  detail?: { value?: string }
  currentTarget?: { dataset?: { index?: number | string } }
}

function readRowIndex(event: WechatDatasetInputEvent): number {
  const raw = event?.currentTarget?.dataset?.index
  return typeof raw === 'number' ? raw : raw !== undefined ? +raw : -1
}

function onTextInput(event: unknown) {
  const e = event as WechatDatasetInputEvent
  const idx = readRowIndex(e)
  const list = cloneItems()
  if (idx < 0 || idx >= list.length) return
  list[idx] = `${e?.detail?.value ?? ''}`
  value.value = list
  emit('updateValue', list)
}

function onPairKeyInput(event: unknown) {
  const e = event as WechatDatasetInputEvent
  const idx = readRowIndex(e)
  const list = cloneItems()
  if (idx < 0 || idx >= list.length) return
  const prev = list[idx]
  const curVal = prev && typeof prev === 'object' ? (prev as DynamicInputPair).value : ''
  list[idx] = { key: `${e?.detail?.value ?? ''}`, value: curVal }
  value.value = list
  emit('updateValue', list)
}

function onPairValInput(event: unknown) {
  const e = event as WechatDatasetInputEvent
  const idx = readRowIndex(e)
  const list = cloneItems()
  if (idx < 0 || idx >= list.length) return
  const prev = list[idx]
  const curKey = prev && typeof prev === 'object' ? (prev as DynamicInputPair).key : ''
  list[idx] = { key: curKey, value: `${e?.detail?.value ?? ''}` }
  value.value = list
  emit('updateValue', list)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-dynamic-input {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  width: 100%;
}
.fmp-ui-dynamic-input--disabled {
  opacity: 0.55;
}
.fmp-ui-dynamic-input__empty-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 36px;
  margin: 0;
  border: 1px dashed var(--fmp-ui-border-color, rgb(214, 214, 222));
  border-radius: var(--fmp-ui-radius, 4px);
  background: #ffffff;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
}
.fmp-ui-dynamic-input__empty-btn::after {
  border: 0;
}
.fmp-ui-dynamic-input__empty-btn--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-dynamic-input__row {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 8px;
  animation: fmp-ui-dyn-row-in 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-dynamic-input__pair {
  display: flex;
  flex: 1;
  flex-direction: row;
  column-gap: 6px;
}
.fmp-ui-dynamic-input__field {
  flex: 1;
  box-sizing: border-box;
  min-width: 0;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: #ffffff;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
}
.fmp-ui-dynamic-input__actions {
  display: flex;
  flex-direction: row;
  flex-shrink: 0;
  column-gap: 4px;
}
.fmp-ui-dynamic-input__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 28px;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 50%;
  background: #ffffff;
  color: var(--fmp-ui-text-color, rgb(82, 88, 96));
  font-size: 14px;
  line-height: 1;
}
.fmp-ui-dynamic-input__btn::after {
  border: 0;
}
.fmp-ui-dynamic-input__btn--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
}
@keyframes fmp-ui-dyn-row-in {
  0% { opacity: 0; transform: translateY(-4px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
