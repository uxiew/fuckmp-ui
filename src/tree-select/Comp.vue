<template fmp-mode="native">
  <view class="fmp-ui-tree-select">
    <view
      class="fmp-ui-tree-select__trigger"
      :class="{
        'fmp-ui-tree-select__trigger--open': show,
        'fmp-ui-tree-select__trigger--disabled': props.disabled
      }"
      @tap="openSheet"
    >
      <text
        class="fmp-ui-tree-select__value"
        :class="{ 'fmp-ui-tree-select__value--placeholder': !displayLabel }"
      >{{ displayLabel || props.placeholder }}</text>
      <view
        v-if="props.clearable && displayLabel && !props.disabled"
        class="fmp-ui-tree-select__clear"
        hover-class="fmp-ui-tree-select__clear--pressed"
        @tap.stop="onClear"
      >
        <text class="fmp-ui-tree-select__clear-icon">×</text>
      </view>
      <text class="fmp-ui-tree-select__arrow" :class="{ 'fmp-ui-tree-select__arrow--open': show }">▾</text>
    </view>

    <page-container
      :show="show"
      :duration="240"
      position="bottom"
      round
      :overlay="true"
      @clickoverlay="closeSheet"
    >
      <view class="fmp-ui-tree-select__sheet">
        <view class="fmp-ui-tree-select__head">
          <text class="fmp-ui-tree-select__title">{{ props.title }}</text>
          <button class="fmp-ui-tree-select__done" hover-class="fmp-ui-tree-select__done--pressed" @tap="closeSheet">完成</button>
        </view>

        <view v-if="props.filterable" class="fmp-ui-tree-select__search">
          <input
            class="fmp-ui-tree-select__search-input"
            :value="keyword"
            :placeholder="props.filterPlaceholder"
            @input="onKeywordInput"
          />
        </view>

        <scroll-view scroll-y class="fmp-ui-tree-select__list">
          <view
            v-for="node in flatNodes"
            :key="node.key"
            class="fmp-ui-tree-select__row"
            :class="{
              'fmp-ui-tree-select__row--selected': node.selected,
              'fmp-ui-tree-select__row--disabled': node.disabled
            }"
            :style="node.indentStyle"
            :hover-class="node.disabled ? 'none' : 'fmp-ui-tree-select__row--pressed'"
            @tap="onRowTap(node)"
          >
            <view
              v-if="node.hasChildren"
              class="fmp-ui-tree-select__toggle"
              @tap.stop="toggleExpand(node.key)"
            >
              <text class="fmp-ui-tree-select__caret" :class="{ 'fmp-ui-tree-select__caret--open': node.expanded }">▸</text>
            </view>
            <view v-else class="fmp-ui-tree-select__spacer" />
            <text class="fmp-ui-tree-select__label">{{ node.label }}</text>
            <text v-if="node.selected" class="fmp-ui-tree-select__check">✓</text>
          </view>
        </scroll-view>
      </view>
    </page-container>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TreeSelectOption, TreeSelectProps } from './types'

interface FlatTreeSelectNode {
  key: string
  label: string
  disabled: boolean
  hasChildren: boolean
  expanded: boolean
  selected: boolean
  indentStyle: string
}

defineOptions({ name: 'NTreeSelect' })

const props = withDefaults(defineProps<TreeSelectProps>(), {
  options: () => [],
  multiple: false,
  filterable: false,
  clearable: false,
  defaultExpandAll: true,
  placeholder: '请选择节点',
  filterPlaceholder: '输入关键词过滤节点',
  title: '选择树节点',
  disabled: false
})

const value = defineModel<string | string[]>('value', { default: '' })
const show = defineModel<boolean>('show', { default: false })

const emit = defineEmits<{
  change: [next: string | string[]]
  clear: []
  updateShow: [visible: boolean]
}>()

const keyword = ref('')
const expandedSet = ref<string[]>([])
const initializedExpand = ref(false)
const flatNodes = ref<FlatTreeSelectNode[]>([])
const displayLabel = ref('')

watch(
  () => [props.options, props.defaultExpandAll],
  () => {
    if (initializedExpand.value || !props.defaultExpandAll) return
    const keys: string[] = []
    const seen = new Set<TreeSelectOption>()
    function collect(list: TreeSelectOption[], depth: number) {
      if (depth > 32) return
      for (let i = 0; i < list.length; i += 1) {
        const it = list[i]
        if (!it || seen.has(it)) continue
        seen.add(it)
        if (Array.isArray(it.children) && it.children.length > 0) {
          keys.push(it.key)
          collect(it.children, depth + 1)
        }
      }
    }
    collect(Array.isArray(props.options) ? props.options : [], 0)
    expandedSet.value = keys
    initializedExpand.value = true
  },
  { immediate: true }
)

watch(
  () => [props.options, value.value, props.multiple, expandedSet.value, keyword.value],
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const selList = props.multiple
      ? (Array.isArray(value.value) ? value.value : [])
      : (typeof value.value === 'string' && value.value ? [value.value] : [])
    const selSet = new Set(selList)
    const expSet = new Set(expandedSet.value)
    const q = keyword.value.trim().toLowerCase()
    const labelMap = new Map<string, string>()
    const rows: FlatTreeSelectNode[] = []
    const visited = new Set<TreeSelectOption>()

    function walk(list: TreeSelectOption[], depth: number) {
      if (depth > 32 || rows.length >= 500) return
      for (let i = 0; i < list.length; i += 1) {
        const it = list[i]
        if (!it || visited.has(it) || rows.length >= 500) continue
        visited.add(it)
        labelMap.set(it.key, it.label)
        const kids = Array.isArray(it.children) ? it.children : []
        const hasChildren = kids.length > 0
        const expanded = q ? true : expSet.has(it.key)
        const matches = !q || it.label.toLowerCase().includes(q)
        if (matches) {
          rows.push({
            key: it.key,
            label: it.label,
            disabled: !!it.disabled,
            hasChildren,
            expanded,
            selected: selSet.has(it.key),
            indentStyle: `padding-left: ${12 + depth * 18}px;`
          })
        }
        if (hasChildren && (expanded || q)) {
          walk(kids, depth + 1)
        }
      }
    }

    walk(src, 0)
    flatNodes.value = rows
    const names = selList.map(k => labelMap.get(k) || k)
    displayLabel.value = names.join('、')
  },
  { immediate: true }
)

function openSheet() {
  if (props.disabled) return
  show.value = true
  emit('updateShow', true)
}

function closeSheet() {
  show.value = false
  emit('updateShow', false)
}

function onKeywordInput(event: unknown) {
  const e = event as { detail?: { value?: string } }
  keyword.value = `${e?.detail?.value ?? ''}`
}

function toggleExpand(key: string) {
  const cur = [...expandedSet.value]
  const pos = cur.indexOf(key)
  if (pos >= 0) cur.splice(pos, 1)
  else cur.push(key)
  expandedSet.value = cur
}

function onRowTap(node: FlatTreeSelectNode) {
  if (node.disabled) return
  if (props.multiple) {
    const cur = Array.isArray(value.value) ? [...value.value] : []
    const pos = cur.indexOf(node.key)
    if (pos >= 0) cur.splice(pos, 1)
    else cur.push(node.key)
    value.value = cur
    emit('change', cur)
  } else {
    value.value = node.key
    emit('change', node.key)
    closeSheet()
  }
}

function onClear() {
  if (props.disabled) return
  const empty = props.multiple ? [] : ''
  value.value = empty
  emit('clear')
  emit('change', empty)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-tree-select__trigger {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 36px;
  padding: 6px 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: var(--fmp-ui-surface, #ffffff);
  transition: border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree-select__trigger--open {
  border-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-tree-select__trigger--disabled {
  opacity: 0.55;
  background: rgb(250, 250, 252);
}
.fmp-ui-tree-select__value {
  flex: 1;
  overflow: hidden;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fmp-ui-tree-select__value--placeholder {
  color: rgb(194, 194, 194);
}
.fmp-ui-tree-select__clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-right: 6px;
  border-radius: 50%;
  background: rgba(142, 148, 156, 0.16);
}
.fmp-ui-tree-select__clear--pressed {
  background: rgba(142, 148, 156, 0.28);
}
.fmp-ui-tree-select__clear-icon {
  color: rgb(96, 102, 110);
  font-size: 12px;
  line-height: 1;
}
.fmp-ui-tree-select__arrow {
  color: rgb(142, 148, 156);
  font-size: 12px;
  transition: transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree-select__arrow--open {
  transform: rotate(180deg);
}
.fmp-ui-tree-select__sheet {
  box-sizing: border-box;
  padding: 14px 16px 24px;
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-tree-select__head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.fmp-ui-tree-select__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 15px;
  font-weight: 600;
}
.fmp-ui-tree-select__done {
  height: 28px;
  margin: 0;
  padding: 0 12px;
  border-radius: 4px;
  background: var(--fmp-ui-primary-color, #18a058);
  color: #ffffff;
  font-size: 12px;
  line-height: 28px;
}
.fmp-ui-tree-select__done::after {
  border: 0;
}
.fmp-ui-tree-select__done--pressed {
  opacity: 0.86;
}
.fmp-ui-tree-select__search {
  margin-bottom: 8px;
}
.fmp-ui-tree-select__search-input {
  box-sizing: border-box;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 4px;
  background: rgb(250, 250, 252);
  font-size: 13px;
}
.fmp-ui-tree-select__list {
  max-height: 260px;
}
.fmp-ui-tree-select__row {
  display: flex;
  flex-direction: row;
  align-items: center;
  min-height: 38px;
  padding-right: 12px;
  border-radius: 4px;
}
.fmp-ui-tree-select__row--pressed {
  background: rgb(245, 245, 248);
}
.fmp-ui-tree-select__row--selected {
  background: rgba(24, 160, 88, 0.08);
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-tree-select__row--disabled {
  opacity: 0.45;
}
.fmp-ui-tree-select__toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-right: 4px;
}
.fmp-ui-tree-select__spacer {
  width: 22px;
  margin-right: 4px;
}
.fmp-ui-tree-select__caret {
  color: rgb(142, 148, 156);
  font-size: 12px;
  transition: transform 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree-select__caret--open {
  transform: rotate(90deg);
}
.fmp-ui-tree-select__label {
  flex: 1;
  font-size: 13px;
  line-height: 1.4;
}
.fmp-ui-tree-select__check {
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 13px;
  font-weight: 700;
}
</style>
