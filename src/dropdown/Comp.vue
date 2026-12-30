<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <view class="fmp-ui-dropdown">
    <view class="fmp-ui-dropdown__trigger" @tap="onTriggerTap">
      <slot />
    </view>

    <view
      v-if="rendered && !closing && props.trigger !== 'manual'"
      class="fmp-ui-dropdown__mask"
      @tap.stop="onMaskTap"
    />

    <view
      v-if="rendered"
      class="fmp-ui-dropdown__menu"
      :class="[
        'fmp-ui-dropdown__menu--' + (props.placement || 'bottom'),
        { 'fmp-ui-dropdown__menu--closing': closing }
      ]"
      :style="menuStyle"
      @tap.stop="noop"
    >
      <view v-if="props.showArrow" class="fmp-ui-dropdown__arrow" />
      <view v-for="item in menuRows" :key="item.rowKey">
        <view v-if="item.type === 'divider'" class="fmp-ui-dropdown__divider" />
        <view v-else-if="item.type === 'group'" class="fmp-ui-dropdown__group">
          <text class="fmp-ui-dropdown__group-text">{{ item.label }}</text>
        </view>
        <view
          v-else
          class="fmp-ui-dropdown__item"
          :class="{
            'fmp-ui-dropdown__item--disabled': item.disabled,
            'fmp-ui-dropdown__item--danger': item.danger
          }"
          :hover-class="item.disabled ? 'none' : 'fmp-ui-dropdown__item--pressed'"
          @tap.stop="onSelect(item.raw)"
        >
          <text v-if="item.icon" class="fmp-ui-dropdown__icon">{{ item.icon }}</text>
          <text class="fmp-ui-dropdown__label">{{ item.label }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { DropdownKey, DropdownOption, DropdownProps } from './types'

interface DropdownRowView {
  rowKey: string
  type: 'option' | 'divider' | 'group'
  label: string
  icon: string
  disabled: boolean
  danger: boolean
  raw: DropdownOption
}

defineOptions({ name: 'NDropdown' })

const props = withDefaults(defineProps<DropdownProps>(), {
  options: () => [],
  placement: 'bottom',
  trigger: 'click',
  showArrow: false,
  disabled: false,
  width: 156
})

const show = defineModel<boolean>('show', { default: false })

const emit = defineEmits<{
  select: [payload: { key: DropdownKey; option: DropdownOption }]
  updateShow: [visible: boolean]
}>()

const rendered = ref(false)
const closing = ref(false)
const leaveSeq = ref(0)
const menuRows = ref<DropdownRowView[]>([])

watch(
  () => props.options,
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const next: DropdownRowView[] = []
    for (let i = 0; i < src.length; i += 1) {
      const opt = src[i]
      if (!opt) continue
      next.push({
        rowKey: `${opt.key ?? opt.type ?? 'item'}-${i}`,
        type: opt.type || 'option',
        label: opt.label || '',
        icon: opt.icon || '',
        disabled: !!opt.disabled,
        danger: !!opt.danger,
        raw: opt
      })
    }
    menuRows.value = next
  },
  { immediate: true }
)

watch(
  () => show.value,
  next => {
    const seq = leaveSeq.value + 1
    leaveSeq.value = seq
    if (next) {
      closing.value = false
      rendered.value = true
    } else if (rendered.value) {
      if (typeof setTimeout === 'function') {
        closing.value = true
        setTimeout(() => {
          if (leaveSeq.value === seq && !show.value) {
            rendered.value = false
            closing.value = false
          }
        }, 150)
      } else {
        rendered.value = false
        closing.value = false
      }
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  leaveSeq.value = leaveSeq.value + 1
})

const menuStyle = computed(() => {
  const w = Math.max(110, Math.floor(props.width || 156))
  return `width: ${w}px;`
})

function onTriggerTap() {
  if (props.disabled || props.trigger === 'manual') return
  const next = !show.value
  show.value = next
  emit('updateShow', next)
}

function onMaskTap() {
  if (!show.value || props.trigger === 'manual') return
  show.value = false
  emit('updateShow', false)
}

function onSelect(item: DropdownOption) {
  if (props.disabled || item.disabled || item.key === undefined) return
  emit('select', { key: item.key, option: item })
  show.value = false
  emit('updateShow', false)
}

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-dropdown {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.fmp-ui-dropdown__trigger {
  display: inline-flex;
  align-items: center;
}
.fmp-ui-dropdown__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 959;
  background: transparent;
}
.fmp-ui-dropdown__menu {
  position: absolute;
  z-index: 960;
  box-sizing: border-box;
  padding: 4px 0;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14);
  animation: fmp-ui-dd-in 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-dropdown__menu--closing {
  animation: fmp-ui-dd-out 0.15s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-dropdown__menu--bottom {
  top: 100%;
  left: 50%;
  margin-top: 8px;
  transform: translateX(-50%);
}
.fmp-ui-dropdown__menu--bottom-start {
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.fmp-ui-dropdown__menu--bottom-end {
  top: 100%;
  right: 0;
  margin-top: 8px;
}
.fmp-ui-dropdown__menu--top {
  bottom: 100%;
  left: 50%;
  margin-bottom: 8px;
  transform: translateX(-50%);
}
.fmp-ui-dropdown__arrow {
  position: absolute;
  top: -4px;
  left: 50%;
  width: 8px;
  height: 8px;
  margin-left: -4px;
  background: var(--fmp-ui-surface, #ffffff);
  transform: rotate(45deg);
}
.fmp-ui-dropdown__divider {
  height: 1px;
  margin: 4px 0;
  background: var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-dropdown__group {
  padding: 6px 12px 2px;
}
.fmp-ui-dropdown__group-text {
  color: rgb(156, 162, 170);
  font-size: 11px;
}
.fmp-ui-dropdown__item {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 8px;
  padding: 8px 12px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
}
.fmp-ui-dropdown__item--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-dropdown__item--danger {
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-dropdown__item--disabled {
  opacity: 0.45;
}
.fmp-ui-dropdown__icon {
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-dropdown__label {
  line-height: 1.35;
}
@keyframes fmp-ui-dd-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes fmp-ui-dd-out {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
</style>
