<template fmp-mode="native">
  <view v-if="visible || closing" class="fmp-ui-card" :class="[
    'fmp-ui-card--' + props.size,
    {
      'fmp-ui-card--borderless': !props.bordered,
      'fmp-ui-card--embedded': props.embedded,
      'fmp-ui-card--segmented': props.segmented,
      'fmp-ui-card--hoverable': props.hoverable,
      'fmp-ui-card--closing': closing
    }
  ]" :hover-class="props.hoverable ? 'fmp-ui-card--pressed' : 'none'">
    <view v-if="slots.cover" class="fmp-ui-card__cover"><slot name="cover" /></view>
    <view v-if="hasHeader" class="fmp-ui-card__header">
      <view class="fmp-ui-card__title-wrap">
        <text v-if="props.title" class="fmp-ui-card__title">{{ props.title }}</text>
        <slot v-else name="header" />
      </view>
      <slot name="header-extra" />
      <text v-if="props.closable" class="fmp-ui-card__close" @tap="onClose">×</text>
    </view>
    <view class="fmp-ui-card__content"><slot /></view>
    <view v-if="slots.footer" class="fmp-ui-card__footer"><slot name="footer" /></view>
    <view v-if="slots.action" class="fmp-ui-card__action"><slot name="action" /></view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, useSlots } from 'vue'
import type { CardProps } from './types'

defineOptions({ name: 'NCard' })

const props = withDefaults(defineProps<CardProps>(), {
  title: '',
  size: 'medium',
  bordered: true,
  embedded: false,
  closable: false,
  segmented: false,
  hoverable: false
})
const emit = defineEmits<{ close: [] }>()
const slots = useSlots()
const visible = ref(true)
const closing = ref(false)
const leaveSeq = ref(0)

const hasHeader = computed(() =>
  Boolean(props.title || props.closable || slots.header || slots['header-extra'])
)

function onClose() {
  if (!visible.value) return
  visible.value = false
  const seq = leaveSeq.value + 1
  leaveSeq.value = seq
  emit('close')
  if (typeof setTimeout === 'function') {
    closing.value = true
    setTimeout(() => {
      if (leaveSeq.value === seq) {
        closing.value = false
      }
    }, 180)
  }
}

onUnmounted(() => {
  leaveSeq.value = leaveSeq.value + 1
  closing.value = false
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-card {
  box-sizing: border-box;
  width: 100%;
  border: 1px solid var(--fmp-ui-card-border, var(--fmp-ui-border-color, rgb(239, 239, 245)));
  border-radius: var(--fmp-ui-radius, 3px);
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition:
    border-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-card--hoverable {
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}
.fmp-ui-card--pressed {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}
.fmp-ui-card--closing {
  animation: fmp-ui-card-out 0.18s var(--fmp-ui-bezier-ease-in, cubic-bezier(0.4, 0, 1, 1)) both;
}
@keyframes fmp-ui-card-out {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.98); }
}
.fmp-ui-card--borderless { border-color: transparent; }
.fmp-ui-card--embedded { background: var(--fmp-ui-surface-embedded, rgb(250, 250, 252)); }
.fmp-ui-card__cover { overflow: hidden; }
.fmp-ui-card__header {
  display: flex;
  align-items: center;
  padding: 19px 24px 0;
}
.fmp-ui-card--segmented .fmp-ui-card__header {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-card--small .fmp-ui-card__header { padding: 12px 16px 0; }
.fmp-ui-card--small.fmp-ui-card--segmented .fmp-ui-card__header { padding-bottom: 10px; }
.fmp-ui-card--large .fmp-ui-card__header { padding: 23px 28px 0; }
.fmp-ui-card--huge .fmp-ui-card__header { padding: 27px 32px 0; }
.fmp-ui-card__title-wrap { flex: 1; min-width: 0; }
.fmp-ui-card__title { font-size: 18px; font-weight: 500; color: var(--fmp-ui-text-color, rgb(31, 34, 37)); }
.fmp-ui-card--small .fmp-ui-card__title { font-size: 16px; }
.fmp-ui-card__close {
  padding-left: 8px;
  color: rgb(118, 124, 130);
  font-size: 18px;
  transition: opacity 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-card__content { padding: 19px 24px 20px; font-size: 14px; line-height: 1.6; }
.fmp-ui-card--small .fmp-ui-card__content { padding: 12px 16px 16px; }
.fmp-ui-card--large .fmp-ui-card__content { padding: 23px 28px 24px; }
.fmp-ui-card--huge .fmp-ui-card__content { padding: 27px 32px 28px; }
.fmp-ui-card__footer,
.fmp-ui-card__action { padding: 0 24px 16px; }
.fmp-ui-card--small .fmp-ui-card__footer,
.fmp-ui-card--small .fmp-ui-card__action { padding: 0 16px 12px; }
.fmp-ui-card--segmented .fmp-ui-card__footer,
.fmp-ui-card--segmented .fmp-ui-card__action {
  padding-top: 12px;
  border-top: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-card--segmented .fmp-ui-card__action {
  background: var(--fmp-ui-surface-embedded, rgb(250, 250, 252));
}
</style>
