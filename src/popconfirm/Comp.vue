<template fmp-mode="native" fmp-host-style="display: inline-flex;">
  <view class="fmp-ui-popconfirm">
    <view class="fmp-ui-popconfirm__trigger" @tap="onTriggerTap">
      <slot name="trigger" />
    </view>

    <view
      v-if="rendered && !closing"
      class="fmp-ui-popconfirm__mask"
      @tap.stop="onMaskTap"
    />

    <view
      v-if="rendered"
      class="fmp-ui-popconfirm__panel"
      :class="[
        'fmp-ui-popconfirm__panel--' + (props.placement || 'top'),
        { 'fmp-ui-popconfirm__panel--closing': closing }
      ]"
      :style="panelStyle"
      @tap.stop="noop"
    >
      <view v-if="props.showArrow" class="fmp-ui-popconfirm__arrow" />
      <view class="fmp-ui-popconfirm__body">
        <view
          v-if="props.showIcon"
          class="fmp-ui-popconfirm__badge"
          :class="'fmp-ui-popconfirm__badge--' + (props.type || 'warning')"
        >
          <text class="fmp-ui-popconfirm__glyph">{{ iconGlyph }}</text>
        </view>
        <view class="fmp-ui-popconfirm__msg">
          <text v-if="props.content" class="fmp-ui-popconfirm__text">{{ props.content }}</text>
          <slot />
        </view>
      </view>
      <view class="fmp-ui-popconfirm__actions">
        <slot name="action" />
        <button
          v-if="props.negativeText"
          class="fmp-ui-popconfirm__btn fmp-ui-popconfirm__btn--ghost"
          hover-class="fmp-ui-popconfirm__btn--pressed"
          @tap.stop="onNegative"
        >{{ props.negativeText }}</button>
        <button
          v-if="props.positiveText"
          class="fmp-ui-popconfirm__btn fmp-ui-popconfirm__btn--primary"
          :class="'fmp-ui-popconfirm__btn--' + (props.type || 'warning')"
          hover-class="fmp-ui-popconfirm__btn--pressed"
          @tap.stop="onPositive"
        >{{ props.positiveText }}</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { PopconfirmProps } from './types'

defineOptions({ name: 'NPopconfirm' })

const props = withDefaults(defineProps<PopconfirmProps>(), {
  content: '',
  placement: 'top',
  positiveText: '确认',
  negativeText: '取消',
  showIcon: true,
  showArrow: true,
  type: 'warning',
  disabled: false,
  width: 220
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{
  positiveClick: []
  negativeClick: []
  updateShow: [visible: boolean]
}>()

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

const iconGlyph = computed(() => {
  const t = props.type || 'warning'
  if (t === 'success') return '✓'
  if (t === 'error') return '×'
  if (t === 'info') return 'i'
  return '!'
})

const panelStyle = computed(() => {
  const w = Math.max(160, Math.floor(props.width || 220))
  return `width: ${w}px;`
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

function onNegative() {
  show.value = false
  emit('negativeClick')
  emit('updateShow', false)
}

function onPositive() {
  show.value = false
  emit('positiveClick')
  emit('updateShow', false)
}

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: inline-flex;
}
.fmp-ui-popconfirm {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.fmp-ui-popconfirm__trigger {
  display: inline-flex;
  align-items: center;
}
.fmp-ui-popconfirm__mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 959;
  background: transparent;
}
.fmp-ui-popconfirm__panel {
  position: absolute;
  z-index: 960;
  box-sizing: border-box;
  padding: 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.14);
  animation: fmp-ui-popconfirm-in 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-popconfirm__panel--closing {
  animation: fmp-ui-popconfirm-out 0.15s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-popconfirm__panel--top {
  bottom: 100%;
  left: 50%;
  margin-bottom: 10px;
  transform: translateX(-50%);
}
.fmp-ui-popconfirm__panel--bottom {
  top: 100%;
  left: 50%;
  margin-top: 10px;
  transform: translateX(-50%);
}
.fmp-ui-popconfirm__panel--left {
  top: 50%;
  right: 100%;
  margin-right: 10px;
  transform: translateY(-50%);
}
.fmp-ui-popconfirm__panel--right {
  top: 50%;
  left: 100%;
  margin-left: 10px;
  transform: translateY(-50%);
}
.fmp-ui-popconfirm__arrow {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-popconfirm__panel--top .fmp-ui-popconfirm__arrow {
  bottom: -4px;
  left: 50%;
  margin-left: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popconfirm__panel--bottom .fmp-ui-popconfirm__arrow {
  top: -4px;
  left: 50%;
  margin-left: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popconfirm__panel--left .fmp-ui-popconfirm__arrow {
  top: 50%;
  right: -4px;
  margin-top: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popconfirm__panel--right .fmp-ui-popconfirm__arrow {
  top: 50%;
  left: -4px;
  margin-top: -4px;
  transform: rotate(45deg);
}
.fmp-ui-popconfirm__body {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  column-gap: 8px;
}
.fmp-ui-popconfirm__badge {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border-radius: 50%;
}
.fmp-ui-popconfirm__badge--warning { background: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-popconfirm__badge--error { background: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-popconfirm__badge--info { background: var(--fmp-ui-info-color, #2080f0); }
.fmp-ui-popconfirm__badge--success { background: var(--fmp-ui-primary-color, #18a058); }
.fmp-ui-popconfirm__glyph {
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 18px;
}
.fmp-ui-popconfirm__msg {
  flex: 1;
}
.fmp-ui-popconfirm__text {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1.45;
}
.fmp-ui-popconfirm__actions {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  column-gap: 6px;
  margin-top: 10px;
}
.fmp-ui-popconfirm__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  margin: 0;
  padding: 0 10px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1;
}
.fmp-ui-popconfirm__btn::after {
  border: 0;
}
.fmp-ui-popconfirm__btn--ghost {
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  background: #ffffff;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-popconfirm__btn--primary {
  background: var(--fmp-ui-primary-color, #18a058);
  color: #ffffff;
}
.fmp-ui-popconfirm__btn--error {
  background: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-popconfirm__btn--pressed {
  opacity: 0.84;
  transform: scale(0.96);
}
@keyframes fmp-ui-popconfirm-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes fmp-ui-popconfirm-out {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
</style>
