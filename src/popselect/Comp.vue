<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <view class="fmp-ui-popselect">
    <view class="fmp-ui-popselect__trigger" @tap="onTriggerTap">
      <slot name="trigger" />
    </view>

    <view
      v-if="rendered && !closing"
      class="fmp-ui-popselect__mask"
      @tap.stop="onMaskTap"
    />

    <view
      v-if="rendered"
      class="fmp-ui-popselect__panel"
      :class="[
        'fmp-ui-popselect__panel--' + (props.placement || 'bottom'),
        { 'fmp-ui-popselect__panel--closing': closing }
      ]"
      :style="panelStyle"
      @tap.stop="noop"
    >
      <slot name="header" />
      <scroll-view
        v-if="rows.length > 0"
        :scroll-y="props.scrollable"
        class="fmp-ui-popselect__list"
        :style="listStyle"
      >
        <view
          v-for="item in rows"
          :key="item.value"
          class="fmp-ui-popselect__item"
          :class="{
            'fmp-ui-popselect__item--selected': item.selected,
            'fmp-ui-popselect__item--disabled': item.disabled
          }"
          :hover-class="item.disabled ? 'none' : 'fmp-ui-popselect__item--pressed'"
          @tap.stop="pickItem(item)"
        >
          <text class="fmp-ui-popselect__label">{{ item.label }}</text>
          <text v-if="item.selected" class="fmp-ui-popselect__check">✓</text>
        </view>
      </scroll-view>
      <view v-else class="fmp-ui-popselect__empty">
        <slot name="empty">
          <text class="fmp-ui-popselect__empty-text">{{ props.emptyText }}</text>
        </slot>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { PopselectOption, PopselectProps, PopselectValue } from './types'

interface PopselectRowView extends PopselectOption {
  selected: boolean
}

defineOptions({ name: 'NPopselect' })

const props = withDefaults(defineProps<PopselectProps>(), {
  options: () => [],
  multiple: false,
  placement: 'bottom',
  scrollable: false,
  maxHeight: 210,
  disabled: false,
  emptyText: '暂无选项',
  width: 168
})

const value = defineModel<PopselectValue | PopselectValue[]>('value', { default: '' })
const show = defineModel<boolean>('show', { default: false })

const emit = defineEmits<{
  change: [next: PopselectValue | PopselectValue[]]
  updateShow: [visible: boolean]
}>()

const rendered = ref(false)
const closing = ref(false)
const leaveSeq = ref(0)
const rows = ref<PopselectRowView[]>([])

watch(
  () => [props.options, value.value, props.multiple],
  () => {
    const src = Array.isArray(props.options) ? props.options : []
    const cur = value.value
    const next: PopselectRowView[] = []
    for (let i = 0; i < src.length; i += 1) {
      const opt = src[i]
      if (!opt) continue
      const selected = props.multiple && Array.isArray(cur)
        ? cur.includes(opt.value)
        : cur === opt.value
      next.push({
        label: opt.label,
        value: opt.value,
        disabled: !!opt.disabled,
        selected
      })
    }
    rows.value = next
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

const panelStyle = computed(() => {
  const w = Math.max(120, Math.floor(props.width || 168))
  return `width: ${w}px;`
})

const listStyle = computed(() => {
  if (!props.scrollable) return ''
  const mh = Math.max(100, Math.floor(props.maxHeight || 210))
  return `max-height: ${mh}px;`
})

function onTriggerTap() {
  if (props.disabled) return
  const next = !show.value
  show.value = next
  emit('updateShow', next)
}

function onMaskTap() {
  if (!show.value) return
  show.value = false
  emit('updateShow', false)
}

function pickItem(item: PopselectRowView) {
  if (props.disabled || item.disabled) return
  if (props.multiple) {
    const cur = Array.isArray(value.value) ? [...value.value] : []
    const pos = cur.indexOf(item.value)
    if (pos >= 0) {
      cur.splice(pos, 1)
    } else {
      cur.push(item.value)
    }
    value.value = cur
    emit('change', cur)
  } else {
    value.value = item.value
    emit('change', item.value)
    show.value = false
    emit('updateShow', false)
  }
}

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-popselect {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.fmp-ui-popselect__trigger {
  display: inline-flex;
  align-items: center;
}
.fmp-ui-popselect__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 959;
  background: transparent;
}
.fmp-ui-popselect__panel {
  position: absolute;
  z-index: 960;
  box-sizing: border-box;
  padding: 4px 0;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14);
  animation: fmp-ui-popselect-in 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-popselect__panel--closing {
  animation: fmp-ui-popselect-out 0.15s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-popselect__panel--bottom {
  top: 100%;
  left: 50%;
  margin-top: 8px;
  transform: translateX(-50%);
}
.fmp-ui-popselect__panel--top {
  bottom: 100%;
  left: 50%;
  margin-bottom: 8px;
  transform: translateX(-50%);
}
.fmp-ui-popselect__panel--left {
  top: 50%;
  right: 100%;
  margin-right: 8px;
  transform: translateY(-50%);
}
.fmp-ui-popselect__panel--right {
  top: 50%;
  left: 100%;
  margin-left: 8px;
  transform: translateY(-50%);
}
.fmp-ui-popselect__item {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
}
.fmp-ui-popselect__item--pressed {
  background: rgb(243, 243, 245);
}
.fmp-ui-popselect__item--selected {
  background: rgba(24, 160, 88, 0.08);
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-popselect__item--disabled {
  opacity: 0.45;
}
.fmp-ui-popselect__label {
  line-height: 1.35;
}
.fmp-ui-popselect__check {
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 13px;
  font-weight: 700;
}
.fmp-ui-popselect__empty {
  padding: 12px;
  text-align: center;
}
.fmp-ui-popselect__empty-text {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
@keyframes fmp-ui-popselect-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes fmp-ui-popselect-out {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
</style>
