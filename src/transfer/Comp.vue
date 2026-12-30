<template fmp-mode="native">
  <view class="fmp-ui-transfer" :class="{ 'fmp-ui-transfer--disabled': props.disabled }">
    <view class="fmp-ui-transfer__tabs">
      <view
        class="fmp-ui-transfer__tab"
        :class="{ 'fmp-ui-transfer__tab--active': activePane === 'source' }"
        @tap="activePane = 'source'"
      >
        <text class="fmp-ui-transfer__tab-text">{{ props.sourceTitle }}（{{ sourceRows.length }}）</text>
      </view>
      <view
        class="fmp-ui-transfer__tab"
        :class="{ 'fmp-ui-transfer__tab--active': activePane === 'target' }"
        @tap="activePane = 'target'"
      >
        <text class="fmp-ui-transfer__tab-text">{{ props.targetTitle }}（{{ targetRows.length }}）</text>
      </view>
    </view>

    <view class="fmp-ui-transfer__toolbar">
      <input
        v-if="props.sourceFilterable && activePane === 'source'"
        class="fmp-ui-transfer__search"
        :value="query"
        :placeholder="props.filterPlaceholder"
        :disabled="props.disabled"
        @input="onQueryInput"
      />
      <view class="fmp-ui-transfer__actions">
        <button
          v-if="activePane === 'source'"
          class="fmp-ui-transfer__action-btn"
          :disabled="props.disabled || sourceRows.length === 0"
          hover-class="fmp-ui-transfer__action-btn--pressed"
          @tap="selectAllSource"
        >全选加入</button>
        <button
          v-if="activePane === 'target' && props.clearable"
          class="fmp-ui-transfer__action-btn fmp-ui-transfer__action-btn--danger"
          :disabled="props.disabled || targetRows.length === 0"
          hover-class="fmp-ui-transfer__action-btn--pressed"
          @tap="clearTarget"
        >清空已选</button>
      </view>
    </view>

    <scroll-view scroll-y class="fmp-ui-transfer__list">
      <view v-if="activePane === 'source'">
        <view v-if="sourceRows.length === 0" class="fmp-ui-transfer__empty">
          <text class="fmp-ui-transfer__empty-text">暂无待选项</text>
        </view>
        <view
          v-for="row in sourceRows"
          :key="row.rowKey"
          class="fmp-ui-transfer__item"
          :class="{ 'fmp-ui-transfer__item--disabled': row.disabled }"
          :hover-class="row.disabled || props.disabled ? 'none' : 'fmp-ui-transfer__item--pressed'"
          @tap="addValue(row)"
        >
          <text class="fmp-ui-transfer__item-label">{{ row.label }}</text>
          <text class="fmp-ui-transfer__item-badge">+ 加入</text>
        </view>
      </view>

      <view v-else>
        <view v-if="targetRows.length === 0" class="fmp-ui-transfer__empty">
          <text class="fmp-ui-transfer__empty-text">尚未选择任何项</text>
        </view>
        <view
          v-for="row in targetRows"
          :key="row.rowKey"
          class="fmp-ui-transfer__item"
          :class="{ 'fmp-ui-transfer__item--disabled': row.disabled }"
          :hover-class="row.disabled || props.disabled ? 'none' : 'fmp-ui-transfer__item--pressed'"
          @tap="removeValue(row)"
        >
          <text class="fmp-ui-transfer__item-label">{{ row.label }}</text>
          <text class="fmp-ui-transfer__item-remove">移除 ×</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TransferOption, TransferProps, TransferValue } from './types'

interface TransferRowView extends TransferOption {
  rowKey: string
}

defineOptions({ name: 'NTransfer' })

const props = withDefaults(defineProps<TransferProps>(), {
  options: () => [],
  sourceTitle: '待选列表',
  targetTitle: '已选列表',
  sourceFilterable: false,
  filterPlaceholder: '搜索待选项',
  clearable: true,
  disabled: false
})

const value = defineModel<TransferValue[]>('value', { default: () => [] })

const emit = defineEmits<{
  change: [next: TransferValue[]]
}>()

const activePane = ref<'source' | 'target'>('source')
const query = ref('')
const sourceRows = ref<TransferRowView[]>([])
const targetRows = ref<TransferRowView[]>([])

watch(
  () => [props.options, value.value, query.value],
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const picked = new Set(Array.isArray(value.value) ? value.value : [])
    const q = query.value.trim().toLowerCase()
    const nextSource: TransferRowView[] = []
    const nextTarget: TransferRowView[] = []
    for (let i = 0; i < src.length; i += 1) {
      const opt = src[i]
      if (!opt) continue
      const row: TransferRowView = {
        rowKey: `tr-${opt.value}`,
        label: opt.label,
        value: opt.value,
        disabled: !!opt.disabled
      }
      if (picked.has(opt.value)) {
        nextTarget.push(row)
      } else if (!q || opt.label.toLowerCase().includes(q)) {
        nextSource.push(row)
      }
    }
    sourceRows.value = nextSource
    targetRows.value = nextTarget
  },
  { immediate: true }
)

function onQueryInput(event: unknown) {
  const e = event as { detail?: { value?: string } }
  query.value = `${e?.detail?.value ?? ''}`
}

function addValue(row: TransferRowView) {
  if (props.disabled || row.disabled) return
  const cur = Array.isArray(value.value) ? [...value.value] : []
  if (!cur.includes(row.value)) {
    cur.push(row.value)
    value.value = cur
    emit('change', cur)
  }
}

function removeValue(row: TransferRowView) {
  if (props.disabled || row.disabled) return
  const cur = (Array.isArray(value.value) ? value.value : []).filter(v => v !== row.value)
  value.value = cur
  emit('change', cur)
}

function selectAllSource() {
  if (props.disabled) return
  const cur = Array.isArray(value.value) ? [...value.value] : []
  const set = new Set(cur)
  for (let i = 0; i < sourceRows.value.length; i += 1) {
    const r = sourceRows.value[i]
    if (r && !r.disabled && !set.has(r.value)) {
      cur.push(r.value)
      set.add(r.value)
    }
  }
  value.value = cur
  emit('change', cur)
}

function clearTarget() {
  if (props.disabled) return
  const disabledSet = new Set(
    (Array.isArray(props.options) ? props.options : [])
      .filter(o => o?.disabled)
      .map(o => o.value)
  )
  const next = (Array.isArray(value.value) ? value.value : []).filter(v => disabledSet.has(v))
  value.value = next
  emit('change', next)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-transfer {
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-transfer--disabled {
  opacity: 0.55;
}
.fmp-ui-transfer__tabs {
  display: flex;
  flex-direction: row;
  padding: 4px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  background: rgb(247, 248, 250);
}
.fmp-ui-transfer__tab {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  height: 32px;
  border-radius: 4px;
  transition: background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-transfer__tab--active {
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
}
.fmp-ui-transfer__tab-text {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  font-weight: 500;
}
.fmp-ui-transfer__tab--active .fmp-ui-transfer__tab-text {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-transfer__toolbar {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  column-gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-transfer__search {
  flex: 1;
  box-sizing: border-box;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 4px;
  background: rgb(250, 250, 252);
  font-size: 12px;
}
.fmp-ui-transfer__actions {
  display: flex;
  flex-direction: row;
  margin-left: auto;
}
.fmp-ui-transfer__action-btn {
  height: 26px;
  margin: 0;
  padding: 0 10px;
  border-radius: 4px;
  background: rgba(24, 160, 88, 0.1);
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 12px;
  line-height: 26px;
}
.fmp-ui-transfer__action-btn::after {
  border: 0;
}
.fmp-ui-transfer__action-btn--danger {
  background: rgba(208, 48, 80, 0.1);
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-transfer__action-btn--pressed {
  opacity: 0.8;
}
.fmp-ui-transfer__list {
  height: 196px;
}
.fmp-ui-transfer__item {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-transfer__item--pressed {
  background: rgb(245, 245, 248);
}
.fmp-ui-transfer__item--disabled {
  opacity: 0.45;
}
.fmp-ui-transfer__item-label {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
}
.fmp-ui-transfer__item-badge {
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 12px;
  font-weight: 600;
}
.fmp-ui-transfer__item-remove {
  color: var(--fmp-ui-error-color, #d03050);
  font-size: 12px;
}
.fmp-ui-transfer__empty {
  padding: 36px 12px;
  text-align: center;
}
.fmp-ui-transfer__empty-text {
  color: rgb(156, 162, 170);
  font-size: 12px;
}
</style>
