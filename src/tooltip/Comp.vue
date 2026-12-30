<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <view class="fmp-ui-tooltip">
    <view class="fmp-ui-tooltip__trigger" @tap="onTriggerTap">
      <slot name="trigger" />
    </view>

    <view
      v-if="rendered && !closing && props.trigger !== 'manual'"
      class="fmp-ui-tooltip__mask"
      @tap.stop="onMaskTap"
    />

    <view
      v-if="rendered"
      class="fmp-ui-tooltip__bubble"
      :class="[
        'fmp-ui-tooltip__bubble--' + (props.placement || 'top'),
        { 'fmp-ui-tooltip__bubble--closing': closing }
      ]"
      :style="bubbleStyle"
      @tap.stop="noop"
    >
      <view v-if="props.showArrow" class="fmp-ui-tooltip__arrow" />
      <text v-if="props.content" class="fmp-ui-tooltip__text">{{ props.content }}</text>
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { TooltipProps } from './types'

defineOptions({ name: 'NTooltip' })

const props = withDefaults(defineProps<TooltipProps>(), {
  content: '',
  placement: 'top',
  trigger: 'click',
  showArrow: true,
  disabled: false,
  maxWidth: 240,
  duration: 0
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
      const autoWait = Math.floor(props.duration || 0)
      if (autoWait > 0 && typeof setTimeout === 'function') {
        setTimeout(() => {
          if (leaveSeq.value === seq && show.value) {
            show.value = false
            emit('updateShow', false)
          }
        }, autoWait)
      }
    } else if (rendered.value) {
      if (typeof setTimeout === 'function') {
        closing.value = true
        setTimeout(() => {
          if (leaveSeq.value === seq && !show.value) {
            rendered.value = false
            closing.value = false
          }
        }, 140)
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

const bubbleStyle = computed(() => {
  const mw = Math.max(80, Math.floor(props.maxWidth || 240))
  return `max-width: ${mw}px;`
})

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
.fmp-ui-tooltip {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.fmp-ui-tooltip__trigger {
  display: inline-flex;
  align-items: center;
}
.fmp-ui-tooltip__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 959;
  background: transparent;
}
.fmp-ui-tooltip__bubble {
  position: absolute;
  z-index: 960;
  box-sizing: border-box;
  min-width: 72px;
  padding: 7px 10px;
  border-radius: var(--fmp-ui-radius, 4px);
  background: rgba(38, 38, 42, 0.94);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
  color: #ffffff;
  animation: fmp-ui-tooltip-in 0.16s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-tooltip__bubble--closing {
  animation: fmp-ui-tooltip-out 0.14s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-tooltip__bubble--top {
  bottom: 100%;
  left: 50%;
  margin-bottom: 9px;
  transform: translateX(-50%);
}
.fmp-ui-tooltip__bubble--bottom {
  top: 100%;
  left: 50%;
  margin-top: 9px;
  transform: translateX(-50%);
}
.fmp-ui-tooltip__bubble--left {
  top: 50%;
  right: 100%;
  margin-right: 9px;
  transform: translateY(-50%);
}
.fmp-ui-tooltip__bubble--right {
  top: 50%;
  left: 100%;
  margin-left: 9px;
  transform: translateY(-50%);
}
.fmp-ui-tooltip__arrow {
  position: absolute;
  width: 7px;
  height: 7px;
  background: rgba(38, 38, 42, 0.94);
}
.fmp-ui-tooltip__bubble--top .fmp-ui-tooltip__arrow {
  bottom: -3px;
  left: 50%;
  margin-left: -3.5px;
  transform: rotate(45deg);
}
.fmp-ui-tooltip__bubble--bottom .fmp-ui-tooltip__arrow {
  top: -3px;
  left: 50%;
  margin-left: -3.5px;
  transform: rotate(45deg);
}
.fmp-ui-tooltip__bubble--left .fmp-ui-tooltip__arrow {
  top: 50%;
  right: -3px;
  margin-top: -3.5px;
  transform: rotate(45deg);
}
.fmp-ui-tooltip__bubble--right .fmp-ui-tooltip__arrow {
  top: 50%;
  left: -3px;
  margin-top: -3.5px;
  transform: rotate(45deg);
}
.fmp-ui-tooltip__text {
  color: #ffffff;
  font-size: 12px;
  line-height: 1.45;
}
@keyframes fmp-ui-tooltip-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes fmp-ui-tooltip-out {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
</style>
