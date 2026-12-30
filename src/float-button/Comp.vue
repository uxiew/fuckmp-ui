<template fmp-mode="native">
  <view
    class="fmp-ui-float-btn"
    :class="[
      'fmp-ui-float-btn--' + (props.shape || 'circle'),
      'fmp-ui-float-btn--' + (props.type || 'default'),
      'fmp-ui-float-btn--' + (props.position || 'relative'),
      { 'fmp-ui-float-btn--disabled': props.disabled }
    ]"
    :style="btnStyle"
    :hover-class="props.disabled ? 'none' : 'fmp-ui-float-btn--pressed'"
    :hover-stay-time="120"
    @tap="onTap"
  >
    <text v-if="props.icon" class="fmp-ui-float-btn__icon">{{ props.icon }}</text>
    <slot />
    <text v-if="props.description" class="fmp-ui-float-btn__desc">{{ props.description }}</text>
    <slot name="description" />
    <view v-if="props.badge" class="fmp-ui-float-btn__badge">
      <text class="fmp-ui-float-btn__badge-text">{{ props.badge }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FloatButtonProps } from './types'

defineOptions({ name: 'NFloatButton' })

const props = withDefaults(defineProps<FloatButtonProps>(), {
  position: 'relative',
  right: 24,
  bottom: 32,
  width: 44,
  height: 44,
  shape: 'circle',
  type: 'default',
  icon: '＋',
  description: '',
  badge: '',
  disabled: false
})

const emit = defineEmits<{
  click: []
}>()

const btnStyle = computed(() => {
  const w = Math.max(32, Math.floor(Number(props.width) || 44))
  const h = Math.max(32, Math.floor(Number(props.height) || 44))
  const parts = [`width: ${w}px`, `min-height: ${h}px`]
  if (props.position === 'fixed') {
    parts.push(`right: ${Math.floor(Number(props.right) || 0)}px`)
    parts.push(`bottom: ${Math.floor(Number(props.bottom) || 0)}px`)
  }
  return parts.join('; ') + ';'
})

function onTap() {
  if (props.disabled) return
  emit('click')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
}
.fmp-ui-float-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 4px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  transform: scale(1);
  transition:
    transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-float-btn--fixed {
  position: fixed;
  z-index: 910;
}
.fmp-ui-float-btn--circle {
  border-radius: 999px;
}
.fmp-ui-float-btn--square {
  border-radius: 10px;
}
.fmp-ui-float-btn--primary {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: var(--fmp-ui-primary-color, #18a058);
  color: #ffffff;
}
.fmp-ui-float-btn--pressed {
  transform: scale(0.92);
}
.fmp-ui-float-btn--disabled {
  opacity: 0.45;
}
.fmp-ui-float-btn__icon {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.1;
}
.fmp-ui-float-btn__desc {
  margin-top: 2px;
  font-size: 10px;
  line-height: 1.15;
}
.fmp-ui-float-btn__badge {
  position: absolute;
  top: -4px;
  right: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-float-btn__badge-text {
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
}
</style>
