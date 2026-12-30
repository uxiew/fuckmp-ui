<template fmp-mode="native">
  <view
    class="fmp-ui-menu"
    :class="[
      'fmp-ui-menu--' + (props.mode || 'vertical'),
      {
        'fmp-ui-menu--collapsed': props.collapsed,
        'fmp-ui-menu--inverted': props.inverted
      }
    ]"
  >
    <view
      v-for="row in flatRows"
      :key="row.key"
      class="fmp-ui-menu__item"
      :class="{
        'fmp-ui-menu__item--active': row.active,
        'fmp-ui-menu__item--disabled': row.disabled,
        'fmp-ui-menu__item--child': row.depth > 0
      }"
      :style="row.padStyle"
      :hover-class="row.disabled ? 'none' : 'fmp-ui-menu__item--pressed'"
      @tap="onRowTap(row)"
    >
      <text v-if="row.icon" class="fmp-ui-menu__icon">{{ row.icon }}</text>
      <text v-if="!props.collapsed || row.depth === 0" class="fmp-ui-menu__label">
        {{ props.collapsed && !row.icon ? row.shortLabel : props.collapsed ? '' : row.label }}
      </text>
      <view v-if="row.badge && !props.collapsed" class="fmp-ui-menu__badge">
        <text class="fmp-ui-menu__badge-text">{{ row.badge }}</text>
      </view>
      <text
        v-if="row.hasChildren && !props.collapsed && props.mode !== 'horizontal'"
        class="fmp-ui-menu__arrow"
        :class="{ 'fmp-ui-menu__arrow--open': row.expanded }"
      >▸</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { MenuOption, MenuProps } from './types'

interface FlatMenuRow {
  key: string
  label: string
  shortLabel: string
  icon: string
  badge: string
  depth: number
  disabled: boolean
  hasChildren: boolean
  expanded: boolean
  active: boolean
  padStyle: string
  raw: MenuOption
}

defineOptions({ name: 'NMenu' })

const props = withDefaults(defineProps<MenuProps>(), {
  options: () => [],
  mode: 'vertical',
  accordion: false,
  collapsed: false,
  indent: 18,
  inverted: false
})

const value = defineModel<string>('value', { default: '' })
const expandedKeys = defineModel<string[]>('expandedKeys', { default: () => [] })

const emit = defineEmits<{
  select: [payload: { key: string; item: MenuOption }]
  expandChange: [keys: string[]]
}>()

const flatRows = ref<FlatMenuRow[]>([])

watch(
  () => [
    props.options,
    props.mode,
    props.collapsed,
    props.indent,
    value.value,
    expandedKeys.value
  ],
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const openSet = new Set(Array.isArray(expandedKeys.value) ? expandedKeys.value : [])
    const indentPx = Math.max(8, Math.floor(props.indent || 18))
    const isHoriz = props.mode === 'horizontal'
    const rows: FlatMenuRow[] = []

    function walk(list: MenuOption[], depth: number) {
      if (depth > 4) return
      for (let i = 0; i < list.length; i += 1) {
        const opt = list[i]
        if (!opt) continue
        const kids = Array.isArray(opt.children) ? opt.children : []
        const hasChildren = kids.length > 0
        const expanded = hasChildren && openSet.has(opt.key)
        const active = value.value === opt.key
        const padLeft = isHoriz || props.collapsed ? 12 : 12 + depth * indentPx
        rows.push({
          key: opt.key,
          label: opt.label,
          shortLabel: opt.label.slice(0, 1),
          icon: opt.icon || '',
          badge: opt.badge || '',
          depth,
          disabled: !!opt.disabled,
          hasChildren,
          expanded,
          active,
          padStyle: isHoriz ? '' : `padding-left: ${padLeft}px;`,
          raw: opt
        })
        if (hasChildren && expanded && !isHoriz && !props.collapsed) {
          walk(kids, depth + 1)
        }
      }
    }

    walk(src, 0)
    flatRows.value = rows
  },
  { immediate: true }
)

function onRowTap(row: FlatMenuRow) {
  if (row.disabled) return
  if (row.hasChildren && props.mode !== 'horizontal' && !props.collapsed) {
    const cur = Array.isArray(expandedKeys.value) ? [...expandedKeys.value] : []
    const idx = cur.indexOf(row.key)
    let next: string[]
    if (idx >= 0) {
      cur.splice(idx, 1)
      next = cur
    } else if (props.accordion && row.depth === 0) {
      next = [row.key]
    } else {
      cur.push(row.key)
      next = cur
    }
    expandedKeys.value = next
    emit('expandChange', next)
    return
  }
  value.value = row.key
  emit('select', { key: row.key, item: row.raw })
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-menu {
  display: flex;
  flex-direction: column;
  row-gap: 4px;
  box-sizing: border-box;
  width: 100%;
  padding: 6px;
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-menu--horizontal {
  flex-direction: row;
  flex-wrap: wrap;
  row-gap: 6px;
  column-gap: 6px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: 0;
}
.fmp-ui-menu--inverted {
  background: rgb(24, 24, 28);
}
.fmp-ui-menu__item {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 38px;
  padding: 0 12px;
  border-radius: var(--fmp-ui-radius, 4px);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-menu--inverted .fmp-ui-menu__item {
  color: rgba(255, 255, 255, 0.82);
}
.fmp-ui-menu--collapsed .fmp-ui-menu__item {
  justify-content: center;
  padding-right: 8px;
  padding-left: 8px;
}
.fmp-ui-menu__item--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-menu--inverted .fmp-ui-menu__item--pressed {
  background: rgba(255, 255, 255, 0.08);
}
.fmp-ui-menu__item--active {
  background: rgba(24, 160, 88, 0.12);
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-menu--inverted .fmp-ui-menu__item--active {
  background: var(--fmp-ui-primary-color, #18a058);
  color: #ffffff;
}
.fmp-ui-menu--horizontal .fmp-ui-menu__item--active {
  border-bottom: 2px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 0;
  background: transparent;
}
.fmp-ui-menu__item--disabled {
  opacity: 0.42;
}
.fmp-ui-menu__icon {
  margin-right: 8px;
  font-size: 14px;
  line-height: 1;
}
.fmp-ui-menu--collapsed .fmp-ui-menu__icon {
  margin-right: 0;
}
.fmp-ui-menu__label {
  flex: 1;
  line-height: 1.35;
}
.fmp-ui-menu__badge {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(24, 160, 88, 0.14);
}
.fmp-ui-menu__badge-text {
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 11px;
  font-weight: 600;
}
.fmp-ui-menu__arrow {
  margin-left: 6px;
  color: rgb(142, 148, 156);
  font-size: 12px;
  transition: transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-menu__arrow--open {
  transform: rotate(90deg);
}
</style>
