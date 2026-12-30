<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <view class="fmp-ui-popover">
    <view class="fmp-ui-popover__trigger" @tap="onTriggerTap">
      <slot name="trigger" />
    </view>

    <view
      v-if="rendered && !closing && props.trigger !== 'manual'"
      class="fmp-ui-popover__mask"
      @tap.stop="onMaskTap"
    />

    <view
      v-if="rendered"
      class="fmp-ui-popover__panel"
      :class="[
        'fmp-ui-popover__panel--' + (props.placement || 'top'),
        'fmp-ui-popover__panel--' + (props.theme || 'light'),
        { 'fmp-ui-popover__panel--closing': closing }
      ]"
      :style="panelStyle"
      @tap.stop="noop"
    >
      <view v-if="props.showArrow" class="fmp-ui-popover__arrow" />
      <view v-if="props.title" class="fmp-ui-popover__header">
        <text class="fmp-ui-popover__title">{{ props.title }}</text>
        <slot name="header" />
      </view>
      <view class="fmp-ui-popover__body">
        <text v-if="props.content" class="fmp-ui-popover__content">{{ props.content }}</text>
        <slot />
      </view>
      <view class="fmp-ui-popover__footer">
        <slot name="footer" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { PopoverProps } from './types'

defineOptions({ name: 'NPopover' })

const props = withDefaults(defineProps<PopoverProps>(), {
  title: '',
  content: '',
  placement: 'top',
  theme: 'light',
  trigger: 'click',
  showArrow: true,
  disabled: false,
  width: ''
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{ updateShow: [visible: boolean] }>()

const rendered = ref(false)
const closing = ref(false)
const leaveSeq = ref(0)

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

const panelStyle = computed(() => (props.width ? `width: ${props.width};` : ''))

function onTriggerTap() {
  if (props.disabled || props.trigger === 'manual') return
  const next = !show.value
  show.value = next
  emit('updateShow', next)
}

function onMaskTap() {
  if (props.disabled || props.trigger === 'manual' || !show.value) return
  show.value = false
  emit('updateShow', false)
}

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-popover {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.fmp-ui-popover__trigger {
  display: inline-flex;
  align-items: center;
}
.fmp-ui-popover__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 959;
  background: transparent;
}
.fmp-ui-popover__panel {
  position: absolute;
  z-index: 960;
  box-sizing: border-box;
  min-width: 120px;
  max-width: 260px;
  padding: 10px 12px;
  border-radius: var(--fmp-ui-radius, 6px);
  animation: fmpPopoverIn 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-popover__panel--closing {
  animation: fmpPopoverOut 0.15s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-popover__panel--light {
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-popover__panel--dark {
  background: rgba(38, 38, 42, 0.94);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.24);
  color: #ffffff;
}
.fmp-ui-popover__panel--top {
  bottom: 100%;
  left: 50%;
  margin-bottom: 10px;
  transform: translateX(-50%);
}
.fmp-ui-popover__panel--bottom {
  top: 100%;
  left: 50%;
  margin-top: 10px;
  transform: translateX(-50%);
}
.fmp-ui-popover__panel--left {
  top: 50%;
  right: 100%;
  margin-right: 10px;
  transform: translateY(-50%);
}
.fmp-ui-popover__panel--right {
  top: 50%;
  left: 100%;
  margin-left: 10px;
  transform: translateY(-50%);
}
.fmp-ui-popover__arrow {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-popover__panel--dark .fmp-ui-popover__arrow {
  background: rgba(38, 38, 42, 0.94);
}
.fmp-ui-popover__panel--top .fmp-ui-popover__arrow {
  bottom: -4px;
  left: 50%;
  margin-left: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popover__panel--bottom .fmp-ui-popover__arrow {
  top: -4px;
  left: 50%;
  margin-left: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popover__panel--left .fmp-ui-popover__arrow {
  top: 50%;
  right: -4px;
  margin-top: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popover__panel--right .fmp-ui-popover__arrow {
  top: 50%;
  left: -4px;
  margin-top: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popover__header {
  margin-bottom: 6px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(128, 128, 136, 0.16);
}
.fmp-ui-popover__title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
}
.fmp-ui-popover__content {
  font-size: 12px;
  line-height: 1.45;
}
@keyframes fmpPopoverIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
@keyframes fmpPopoverOut {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
</style>
