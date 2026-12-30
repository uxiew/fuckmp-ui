<template fmp-mode="native">
  <view class="fmp-ui-tree" :class="{ 'fmp-ui-tree--block-line': props.blockLine }">
    <block v-if="visibleNodes.length > 0">
      <view
        v-for="item in visibleNodes"
        :key="item.id"
        class="fmp-ui-tree__node"
        :class="{
          'fmp-ui-tree__node--selected': item.selected,
          'fmp-ui-tree__node--disabled': item.disabled
        }"
        :style="item.padStyle"
        :hover-class="item.disabled ? 'none' : 'fmp-ui-tree__node--pressed'"
        :hover-stay-time="100"
        @tap="onRowTap(item.rawKey)"
      >
        <view
          class="fmp-ui-tree__switcher"
          :class="{
            'fmp-ui-tree__switcher--expanded': item.expanded,
            'fmp-ui-tree__switcher--leaf': !item.hasChildren
          }"
          @tap.stop="onSwitcherTap(item.rawKey)"
        >
          <text v-if="item.hasChildren" class="fmp-ui-tree__arrow">▸</text>
        </view>

        <view
          v-if="props.checkable"
          class="fmp-ui-tree__checkbox"
          :class="{
            'fmp-ui-tree__checkbox--checked': item.checked,
            'fmp-ui-tree__checkbox--disabled': item.disabled
          }"
          @tap.stop="onCheckboxTap(item.rawKey)"
        >
          <text class="fmp-ui-tree__checkmark">✓</text>
        </view>

        <text class="fmp-ui-tree__label">{{ item.label }}</text>
      </view>
    </block>

    <view v-else class="fmp-ui-tree__empty">
      <text class="fmp-ui-tree__empty-text">{{ props.emptyText }}</text>
      <slot name="empty" />
    </view>

    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { TreeKey, TreeOption, TreeProps } from './types'

defineOptions({ name: 'NTree' })

const props = withDefaults(defineProps<TreeProps>(), {
  data: () => [],
  selectable: true,
  multiple: false,
  checkable: false,
  accordion: false,
  blockLine: true,
  defaultExpandAll: false,
  indent: 20,
  pattern: '',
  emptyText: '暂无节点'
})

const expandedKeys = defineModel<TreeKey[]>('expandedKeys', { default: () => [] })
const selectedKeys = defineModel<TreeKey[]>('selectedKeys', { default: () => [] })
const checkedKeys = defineModel<TreeKey[]>('checkedKeys', { default: () => [] })

const emit = defineEmits<{
  expand: [keys: TreeKey[]]
  select: [keys: TreeKey[]]
  check: [keys: TreeKey[]]
}>()

const initializedExpandAll = ref(false)

function collectAllBranchKeys(nodes: TreeOption[]): TreeKey[] {
  const keys: TreeKey[] = []
  const seen = new Set<TreeKey>()
  const walk = (list: TreeOption[], depth: number) => {
    if (depth > 32) return
    for (const item of list) {
      if (seen.has(item.key)) continue
      seen.add(item.key)
      if (item.children && item.children.length > 0) {
        keys.push(item.key)
        walk(item.children, depth + 1)
      }
    }
  }
  walk(nodes, 0)
  return keys
}

watch(
  () => [props.defaultExpandAll, props.data] as const,
  ([expandAll, nodes]) => {
    if (expandAll && !initializedExpandAll.value && (expandedKeys.value || []).length === 0 && (nodes || []).length > 0) {
      initializedExpandAll.value = true
      expandedKeys.value = collectAllBranchKeys(nodes)
    }
  },
  { immediate: true }
)

interface FlatTreeItem {
  id: string
  rawKey: TreeKey
  label: string
  depth: number
  padStyle: string
  hasChildren: boolean
  expanded: boolean
  selected: boolean
  checked: boolean
  disabled: boolean
  siblingBranchKeys: TreeKey[]
}

const nodeLookup = computed(() => {
  const map = new Map<TreeKey, { node: TreeOption; siblingBranchKeys: TreeKey[] }>()
  const walk = (list: TreeOption[], depth: number) => {
    if (depth > 32) return
    const branchSiblings = list
      .filter(item => item.children && item.children.length > 0)
      .map(item => item.key)
    for (const item of list) {
      if (map.has(item.key)) continue
      map.set(item.key, { node: item, siblingBranchKeys: branchSiblings })
      if (item.children && item.children.length > 0) {
        walk(item.children, depth + 1)
      }
    }
  }
  walk(props.data || [], 0)
  return map
})

const visibleNodes = computed<FlatTreeItem[]>(() => {
  const query = (props.pattern || '').trim().toLowerCase()
  const expandedSet = new Set(expandedKeys.value || [])
  const selectedSet = new Set(selectedKeys.value || [])
  const checkedSet = new Set(checkedKeys.value || [])
  const stepPx = Math.max(8, Number(props.indent) || 20)

  const matchedKeys = new Set<TreeKey>()
  const forceExpandKeys = new Set<TreeKey>()

  if (query) {
    const visitedFilter = new Set<TreeKey>()
    const checkSubtree = (node: TreeOption, depth: number): boolean => {
      if (depth > 32 || visitedFilter.has(node.key)) return false
      visitedFilter.add(node.key)
      const selfMatch = (node.label || '').toLowerCase().includes(query)
      let childMatch = false
      for (const child of node.children || []) {
        if (checkSubtree(child, depth + 1)) childMatch = true
      }
      if (selfMatch || childMatch) {
        matchedKeys.add(node.key)
        if (childMatch) forceExpandKeys.add(node.key)
        return true
      }
      return false
    }
    for (const root of props.data || []) {
      checkSubtree(root, 0)
    }
  }

  const out: FlatTreeItem[] = []
  const visitedFlat = new Set<TreeKey>()
  const flatten = (list: TreeOption[], depth: number) => {
    if (depth > 32 || out.length >= 500) return
    const siblingBranches = list
      .filter(item => item.children && item.children.length > 0)
      .map(item => item.key)
    for (const item of list) {
      if (out.length >= 500) break
      if (visitedFlat.has(item.key)) continue
      if (query && !matchedKeys.has(item.key)) continue
      visitedFlat.add(item.key)
      const hasChildren = Boolean(item.children && item.children.length > 0)
      const isExpanded = hasChildren && (query ? forceExpandKeys.has(item.key) || expandedSet.has(item.key) : expandedSet.has(item.key))
      out.push({
        id: `${item.key}`,
        rawKey: item.key,
        label: item.label || '',
        depth,
        padStyle: `padding-left: ${8 + depth * stepPx}px;`,
        hasChildren,
        expanded: isExpanded,
        selected: selectedSet.has(item.key),
        checked: checkedSet.has(item.key),
        disabled: Boolean(item.disabled),
        siblingBranchKeys: siblingBranches
      })
      if (hasChildren && isExpanded) {
        flatten(item.children!, depth + 1)
      }
    }
  }
  flatten(props.data || [], 0)
  return out
})

function onSwitcherTap(key: TreeKey) {
  const entry = nodeLookup.value.get(key)
  if (!entry || !entry.node.children || entry.node.children.length === 0) return
  const cur = new Set(expandedKeys.value || [])
  if (cur.has(key)) {
    cur.delete(key)
  } else {
    if (props.accordion) {
      for (const sib of entry.siblingBranchKeys) {
        cur.delete(sib)
      }
    }
    cur.add(key)
  }
  const next = [...cur]
  expandedKeys.value = next
  emit('expand', next)
}

function onCheckboxTap(key: TreeKey) {
  const entry = nodeLookup.value.get(key)
  if (!entry || entry.node.disabled) return
  const cur = new Set(checkedKeys.value || [])
  if (cur.has(key)) cur.delete(key)
  else cur.add(key)
  const next = [...cur]
  checkedKeys.value = next
  emit('check', next)
}

function onRowTap(key: TreeKey) {
  const entry = nodeLookup.value.get(key)
  if (!entry || entry.node.disabled) return
  if (!props.selectable) {
    if (entry.node.children && entry.node.children.length > 0) {
      onSwitcherTap(key)
    }
    return
  }
  const cur = new Set(selectedKeys.value || [])
  let next: TreeKey[]
  if (props.multiple) {
    if (cur.has(key)) cur.delete(key)
    else cur.add(key)
    next = [...cur]
  } else {
    next = cur.has(key) ? [] : [key]
  }
  selectedKeys.value = next
  emit('select', next)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-tree {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-tree__node {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 34px;
  margin-bottom: 2px;
  padding-top: 5px;
  padding-right: 10px;
  padding-bottom: 5px;
  border-radius: var(--fmp-ui-radius, 4px);
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree__node--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-tree__node--selected {
  background: rgba(24, 160, 88, 0.12);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-tree__node--disabled {
  opacity: 0.45;
}
.fmp-ui-tree__switcher {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-right: 4px;
  color: rgb(118, 124, 130);
  transform: rotate(0deg);
  transition: transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree__switcher--expanded {
  transform: rotate(90deg);
}
.fmp-ui-tree__arrow {
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-tree__checkbox {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  margin-right: 8px;
  border: 1px solid rgb(208, 208, 214);
  border-radius: 3px;
  background: var(--fmp-ui-surface, #ffffff);
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree__checkbox--checked {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-tree__checkmark {
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  opacity: 0;
  transform: scale(0.5);
  transition:
    opacity 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tree__checkbox--checked .fmp-ui-tree__checkmark {
  opacity: 1;
  transform: scale(1);
}
.fmp-ui-tree__label {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  line-height: 1.4;
}
.fmp-ui-tree__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 12px;
}
.fmp-ui-tree__empty-text {
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
  font-size: 13px;
}
</style>
