<template fmp-mode="native">
  <view
    v-if="props.inline || isVisible"
    class="fmp-ui-notification-host"
    :class="[
      props.inline ? 'fmp-ui-notification-host--inline' : 'fmp-ui-notification-host--fixed',
      'fmp-ui-notification-host--' + (props.placement || 'top')
    ]"
    :style="hostStyle"
  >
    <view
      class="fmp-ui-notification"
      :class="{
        'fmp-ui-notification--entering': !props.inline && !closing,
        'fmp-ui-notification--closing': !props.inline && closing
      }"
    >
      <view
        v-if="mergedType !== 'default'"
        class="fmp-ui-notification__badge"
        :class="'fmp-ui-notification__badge--' + mergedType"
      >
        <text class="fmp-ui-notification__glyph">{{ glyph }}</text>
      </view>
      <view class="fmp-ui-notification__main">
        <view class="fmp-ui-notification__header">
          <text v-if="props.title" class="fmp-ui-notification__title">{{ props.title }}</text>
          <slot name="header" />
          <button
            v-if="props.closable"
            class="fmp-ui-notification__close"
            hover-class="fmp-ui-notification__close--pressed"
            @tap.stop="handleClose"
          >×</button>
        </view>
        <text v-if="props.description" class="fmp-ui-notification__desc">{{ props.description }}</text>
        <view class="fmp-ui-notification__body">
          <text v-if="props.content" class="fmp-ui-notification__content">{{ props.content }}</text>
          <slot />
        </view>
        <view v-if="props.meta" class="fmp-ui-notification__meta-row">
          <text class="fmp-ui-notification__meta">{{ props.meta }}</text>
        </view>
        <slot name="footer" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import type { NotificationProps, NotificationType } from './types'

defineOptions({ name: 'NNotification' })

const props = withDefaults(defineProps<NotificationProps>(), {
  type: 'default',
  title: '',
  description: '',
  content: '',
  meta: '',
  closable: true,
  placement: 'top',
  safeAreaInsetTop: true,
  topOffset: 12,
  inline: false
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{ close: [] }>()

const statusBarHeight = ref(20)
const closing = ref(false)
const leaveSeq = ref(0)

const isVisible = computed(() => show.value || closing.value)
const mergedType = computed<NotificationType>(() => props.type || 'default')

const glyph = computed(() => {
  const cur = mergedType.value
  if (cur === 'success') return '✓'
  if (cur === 'warning') return '!'
  if (cur === 'error') return '×'
  return 'i'
})

onMounted(() => {
  const host = (globalThis as unknown as { wx?: { getWindowInfo?: () => { statusBarHeight?: number } } }).wx
  if (host && typeof host.getWindowInfo === 'function') {
    const info = host.getWindowInfo()
    if (info && typeof info.statusBarHeight === 'number') {
      statusBarHeight.value = info.statusBarHeight
    }
  }
})

watch(show, (next, prev) => {
  if (next) {
    leaveSeq.value = leaveSeq.value + 1
    closing.value = false
  } else if (prev) {
    const seq = leaveSeq.value + 1
    leaveSeq.value = seq
    if (typeof setTimeout === 'function') {
      closing.value = true
      setTimeout(() => {
        if (leaveSeq.value === seq && !show.value) {
          closing.value = false
        }
      }, 200)
    } else {
      closing.value = false
    }
  }
})

onUnmounted(() => {
  leaveSeq.value = leaveSeq.value + 1
  closing.value = false
})

const hostStyle = computed(() => {
  if (props.inline) return ''
  const base = Math.max(0, Math.floor(props.topOffset ?? 12))
  if (props.placement === 'bottom') {
    return `bottom: ${base + 16}px;`
  }
  const topPx = props.safeAreaInsetTop ? statusBarHeight.value + 44 + base : base
  return `top: ${topPx}px;`
})

function handleClose() {
  show.value = false
  emit('close')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-notification-host--fixed {
  position: fixed;
  right: 14px;
  left: 14px;
  z-index: 1010;
  display: flex;
  justify-content: center;
}
.fmp-ui-notification-host--top-right {
  justify-content: flex-end;
}
.fmp-ui-notification {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  column-gap: 12px;
  box-sizing: border-box;
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: 8px;
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.14);
}
.fmp-ui-notification-host--inline .fmp-ui-notification {
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
}
.fmp-ui-notification--entering {
  animation: fmp-ui-notify-in 0.24s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
.fmp-ui-notification--closing {
  animation: fmp-ui-notify-out 0.2s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
.fmp-ui-notification__badge {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 50%;
}
.fmp-ui-notification__badge--info { background: var(--fmp-ui-info-color, #2080f0); }
.fmp-ui-notification__badge--success { background: var(--fmp-ui-primary-color, #18a058); }
.fmp-ui-notification__badge--warning { background: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-notification__badge--error { background: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-notification__glyph {
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 22px;
}
.fmp-ui-notification__main {
  flex: 1;
  min-width: 0;
}
.fmp-ui-notification__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.fmp-ui-notification__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
}
.fmp-ui-notification__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border-radius: 4px;
  background: transparent;
  color: rgb(142, 148, 156);
  font-size: 16px;
  line-height: 1;
}
.fmp-ui-notification__close::after {
  border: 0;
}
.fmp-ui-notification__close--pressed {
  background: rgba(46, 51, 56, 0.08);
}
.fmp-ui-notification__desc {
  display: block;
  margin-top: 3px;
  color: rgb(118, 124, 130);
  font-size: 12px;
}
.fmp-ui-notification__body {
  margin-top: 6px;
}
.fmp-ui-notification__content {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1.5;
}
.fmp-ui-notification__meta-row {
  margin-top: 8px;
}
.fmp-ui-notification__meta {
  color: rgb(156, 162, 170);
  font-size: 11px;
}
@keyframes fmp-ui-notify-in {
  0% { opacity: 0; transform: translateY(-16px) scale(0.96); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes fmp-ui-notify-out {
  0% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-14px) scale(0.96); }
}
</style>
