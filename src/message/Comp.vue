<template fmp-mode="native">
  <view v-if="show" class="fmp-ui-message-host" :style="hostPositionStyle">
    <view class="fmp-ui-message" :class="'fmp-ui-message--' + mergedType">
      <view v-if="mergedType === 'loading'" class="fmp-ui-message__spinner" aria-hidden="true">
        <view class="fmp-ui-message__spinner-clip">
          <view class="fmp-ui-message__spinner-ring" />
        </view>
      </view>
      <view v-else class="fmp-ui-message__badge" :class="'fmp-ui-message__badge--' + mergedType">
        <text class="fmp-ui-message__glyph">{{ glyph }}</text>
      </view>

      <text class="fmp-ui-message__content"><slot>{{ props.content }}</slot></text>

      <button v-if="props.closable" class="fmp-ui-message__close" aria-label="关闭消息" @tap.stop="handleClose">
        <text class="fmp-ui-message__close-icon">×</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { MessageProps, MessageType } from './types'

defineOptions({ name: 'NMessage' })

const props = withDefaults(defineProps<MessageProps>(), {
  type: 'info',
  content: '',
  closable: false,
  safeAreaInsetTop: true,
  topOffset: 12
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{ close: [] }>()

const statusBarHeight = ref(20)

onMounted(() => {
  const host = (globalThis as unknown as { wx?: { getWindowInfo?: () => { statusBarHeight?: number } } }).wx
  if (host && typeof host.getWindowInfo === 'function') {
    const info = host.getWindowInfo()
    if (info && typeof info.statusBarHeight === 'number') {
      statusBarHeight.value = info.statusBarHeight
    }
  }
})

const mergedType = computed<MessageType>(() => props.type || 'info')

const glyph = computed(() => {
  const current = mergedType.value
  if (current === 'success') return '✓'
  if (current === 'warning') return '!'
  if (current === 'error') return '×'
  return 'i'
})

const hostPositionStyle = computed(() => {
  const base = Math.max(0, Math.floor(props.topOffset ?? 12))
  const topPx = props.safeAreaInsetTop ? statusBarHeight.value + 44 + base : base
  return `top: ${topPx}px;`
})

function handleClose() {
  show.value = false
  emit('close')
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-message-host {
  position: fixed;
  right: 16px;
  left: 16px;
  z-index: 1000;
  display: flex;
  justify-content: center;
}
.fmp-ui-message {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  max-width: 100%;
  padding: 10px 14px;
  border: 1px solid rgba(224, 224, 230, 0.9);
  border-radius: 6px;
  background: var(--fmp-ui-surface, #fff);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
}
.fmp-ui-message__badge {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-right: 8px;
  border-radius: 50%;
}
.fmp-ui-message__badge--info { background: #2080f0; }
.fmp-ui-message__badge--success { background: var(--fmp-ui-primary-color, #18a058); }
.fmp-ui-message__badge--warning { background: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-message__badge--error { background: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-message__glyph {
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  line-height: 18px;
}
.fmp-ui-message__spinner {
  position: relative;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-right: 8px;
  animation: fmp-ui-msg-spin 0.8s linear infinite;
}
.fmp-ui-message__spinner-clip {
  width: 16px;
  height: 8px;
  overflow: hidden;
}
.fmp-ui-message__spinner-ring {
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border: 2px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
}
@keyframes fmp-ui-msg-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.fmp-ui-message__content {
  flex: 1;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  line-height: 1.4;
}
.fmp-ui-message__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin: 0 0 0 8px;
  padding: 0;
  background: transparent;
}
.fmp-ui-message__close::after { border: 0; }
.fmp-ui-message__close-icon {
  color: rgb(142, 148, 156);
  font-size: 15px;
  line-height: 20px;
}
</style>
