<template fmp-mode="native" fmp-host-style-expr="props.block ? 'display: block; width: 100%;' : ''">
  <button class="fmp-ui-button" :class="[
    'fmp-ui-button--' + props.type,
    'fmp-ui-button--' + props.size,
    {
      'fmp-ui-button--round': props.round,
      'fmp-ui-button--circle': props.circle,
      'fmp-ui-button--dashed': props.dashed,
      'fmp-ui-button--ghost': props.ghost,
      'fmp-ui-button--text': props.text,
      'fmp-ui-button--secondary': props.secondary,
      'fmp-ui-button--quaternary': props.quaternary,
      'fmp-ui-button--strong': props.strong,
      'fmp-ui-button--borderless': !props.bordered,
      'fmp-ui-button--icon-right': props.iconPlacement === 'right',
      'fmp-ui-button--block': props.block,
      'fmp-ui-button--disabled': props.disabled,
      'fmp-ui-button--loading': props.loading
    }
  ]" :style="customButtonStyle" :disabled="props.disabled"
    :hover-stay-time="220"
    :hover-class="props.disabled || props.loading ? 'none' : 'fmp-ui-button--pressed'"
    @tap="handleClick">
    <view v-if="!props.text && !props.quaternary && !props.disabled && !props.loading" class="fmp-ui-button__wave" />
    <view v-if="props.loading" class="fmp-ui-button__spinner">
      <view class="fmp-ui-button__spinner-track" />
      <view class="fmp-ui-button__spinner-clip">
        <view class="fmp-ui-button__spinner-arc" />
      </view>
    </view>
    <slot v-else name="icon" />
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './types'

defineOptions({ name: 'NButton' })

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'default',
  size: 'medium',
  round: false,
  circle: false,
  dashed: false,
  ghost: false,
  text: false,
  secondary: false,
  quaternary: false,
  strong: false,
  bordered: true,
  color: '',
  textColor: '',
  iconPlacement: 'left',
  block: false,
  disabled: false,
  loading: false
})
const emit = defineEmits<{ click: [event: unknown] }>()

const customButtonStyle = computed(() => {
  let css = ''
  if (props.color) {
    if (props.ghost || props.dashed || props.text || props.quaternary) {
      css += `color: ${props.color}; --fmp-ui-btn-spinner-color: ${props.color}; --fmp-ui-btn-wave-color: ${props.color};`
      if (props.ghost || props.dashed) css += ` border-color: ${props.color};`
    } else if (props.secondary) {
      css += `color: ${props.color}; border-color: transparent; --fmp-ui-btn-spinner-color: ${props.color};`
    } else {
      css += `background: ${props.color}; border-color: ${props.color}; color: #fff; --fmp-ui-btn-spinner-color: #fff; --fmp-ui-btn-wave-color: ${props.color};`
    }
  }
  if (props.textColor) {
    css += (css ? ' ' : '') + `color: ${props.textColor}; --fmp-ui-btn-spinner-color: ${props.textColor};`
  }
  return css
})

function handleClick(event: unknown) {
  if (!props.disabled && !props.loading) emit('click', event)
}
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-button {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  --fmp-ui-btn-wave-color: var(--fmp-ui-primary-color, #18a058);
  position: relative;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  column-gap: 6px;
  box-sizing: border-box;
  overflow: visible;
  white-space: nowrap;
  margin: 0;
  padding: 0 14px;
  height: 34px;
  line-height: 1;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 3px);
  background: transparent;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
  font-weight: 400;
  transition:
    color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.14s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-button::after { border: 0; }
.fmp-ui-button--icon-right { flex-direction: row-reverse; }
.fmp-ui-button--strong { font-weight: 500; }
.fmp-ui-button--tiny { height: 22px; padding: 0 6px; font-size: 12px; border-radius: var(--fmp-ui-radius-small, 2px); }
.fmp-ui-button--small { height: 28px; padding: 0 10px; font-size: 14px; }
.fmp-ui-button--large { height: 40px; padding: 0 18px; font-size: 15px; }
.fmp-ui-button--round { border-radius: 17px; padding: 0 18px; }
.fmp-ui-button--tiny.fmp-ui-button--round { border-radius: 11px; padding: 0 10px; }
.fmp-ui-button--small.fmp-ui-button--round { border-radius: 14px; padding: 0 14px; }
.fmp-ui-button--large.fmp-ui-button--round { border-radius: 20px; padding: 0 22px; }
.fmp-ui-button--circle { width: 34px; padding: 0; border-radius: 50%; }
.fmp-ui-button--tiny.fmp-ui-button--circle { width: 22px; }
.fmp-ui-button--small.fmp-ui-button--circle { width: 28px; }
.fmp-ui-button--large.fmp-ui-button--circle { width: 40px; }
.fmp-ui-button--block { display: flex; width: 100%; }
.fmp-ui-button--primary {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-on-primary, #fff);
  --fmp-ui-btn-wave-color: var(--fmp-ui-primary-color, #18a058);
  background: var(--fmp-ui-primary-color, #18a058);
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-on-primary, #fff);
}
.fmp-ui-button--info {
  --fmp-ui-btn-spinner-color: #fff;
  --fmp-ui-btn-wave-color: var(--fmp-ui-info-color, #2080f0);
  background: var(--fmp-ui-info-color, #2080f0);
  border-color: var(--fmp-ui-info-color, #2080f0);
  color: #fff;
}
.fmp-ui-button--success {
  --fmp-ui-btn-spinner-color: #fff;
  --fmp-ui-btn-wave-color: var(--fmp-ui-success-color, #18a058);
  background: var(--fmp-ui-success-color, #18a058);
  border-color: var(--fmp-ui-success-color, #18a058);
  color: #fff;
}
.fmp-ui-button--warning {
  --fmp-ui-btn-spinner-color: #fff;
  --fmp-ui-btn-wave-color: var(--fmp-ui-warning-color, #f0a020);
  background: var(--fmp-ui-warning-color, #f0a020);
  border-color: var(--fmp-ui-warning-color, #f0a020);
  color: #fff;
}
.fmp-ui-button--error {
  --fmp-ui-btn-spinner-color: #fff;
  --fmp-ui-btn-wave-color: var(--fmp-ui-error-color, #d03050);
  background: var(--fmp-ui-error-color, #d03050);
  border-color: var(--fmp-ui-error-color, #d03050);
  color: #fff;
}
.fmp-ui-button--tertiary,
.fmp-ui-button--secondary {
  background: var(--fmp-ui-tertiary-color, rgba(46, 51, 56, 0.05));
  border-color: transparent;
}
.fmp-ui-button--secondary.fmp-ui-button--primary,
.fmp-ui-button--secondary.fmp-ui-button--success {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-primary-color, #18a058);
  background: rgba(24, 160, 88, 0.16);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-button--secondary.fmp-ui-button--info {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-info-color, #2080f0);
  background: rgba(32, 128, 240, 0.16);
  color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-button--secondary.fmp-ui-button--warning {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-warning-color, #f0a020);
  background: rgba(240, 160, 32, 0.16);
  color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-button--secondary.fmp-ui-button--error {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-error-color, #d03050);
  background: rgba(208, 48, 80, 0.16);
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-button--quaternary {
  background: transparent;
  border-color: transparent;
}
.fmp-ui-button--ghost,
.fmp-ui-button--dashed,
.fmp-ui-button--text {
  background: transparent;
}
.fmp-ui-button--dashed { border-style: dashed; }
.fmp-ui-button--borderless { border-color: transparent; }
.fmp-ui-button--text { border-color: transparent; padding-left: 0; padding-right: 0; height: auto; }
.fmp-ui-button--ghost.fmp-ui-button--primary,
.fmp-ui-button--dashed.fmp-ui-button--primary,
.fmp-ui-button--text.fmp-ui-button--primary,
.fmp-ui-button--quaternary.fmp-ui-button--primary {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-button--ghost.fmp-ui-button--info,
.fmp-ui-button--dashed.fmp-ui-button--info,
.fmp-ui-button--text.fmp-ui-button--info,
.fmp-ui-button--quaternary.fmp-ui-button--info {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-info-color, #2080f0);
  color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-button--ghost.fmp-ui-button--success,
.fmp-ui-button--dashed.fmp-ui-button--success,
.fmp-ui-button--text.fmp-ui-button--success,
.fmp-ui-button--quaternary.fmp-ui-button--success {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-success-color, #18a058);
  color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-button--ghost.fmp-ui-button--warning,
.fmp-ui-button--dashed.fmp-ui-button--warning,
.fmp-ui-button--text.fmp-ui-button--warning,
.fmp-ui-button--quaternary.fmp-ui-button--warning {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-warning-color, #f0a020);
  color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-button--ghost.fmp-ui-button--error,
.fmp-ui-button--dashed.fmp-ui-button--error,
.fmp-ui-button--text.fmp-ui-button--error,
.fmp-ui-button--quaternary.fmp-ui-button--error {
  --fmp-ui-btn-spinner-color: var(--fmp-ui-error-color, #d03050);
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-button--ghost.fmp-ui-button--primary,
.fmp-ui-button--dashed.fmp-ui-button--primary { border-color: var(--fmp-ui-primary-color, #18a058); }
.fmp-ui-button--ghost.fmp-ui-button--info,
.fmp-ui-button--dashed.fmp-ui-button--info { border-color: var(--fmp-ui-info-color, #2080f0); }
.fmp-ui-button--ghost.fmp-ui-button--success,
.fmp-ui-button--dashed.fmp-ui-button--success { border-color: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-button--ghost.fmp-ui-button--warning,
.fmp-ui-button--dashed.fmp-ui-button--warning { border-color: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-button--ghost.fmp-ui-button--error,
.fmp-ui-button--dashed.fmp-ui-button--error { border-color: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-button--pressed { opacity: 0.84; transform: scale(0.98); }
.fmp-ui-button--quaternary.fmp-ui-button--pressed { background: rgba(46, 51, 56, 0.09); opacity: 1; }
.fmp-ui-button--disabled,
.fmp-ui-button--loading { opacity: 0.5; }
.fmp-ui-button__wave {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: inherit;
  opacity: 0;
}
.fmp-ui-button--pressed .fmp-ui-button__wave {
  animation: fmp-ui-button-wave 0.45s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
@keyframes fmp-ui-button-wave {
  0% { opacity: 0.55; box-shadow: 0 0 0.5px 0 var(--fmp-ui-btn-wave-color, #18a058); }
  100% { opacity: 0; box-shadow: 0 0 0.5px 4.5px var(--fmp-ui-btn-wave-color, #18a058); }
}
/* Skyline 不支持 currentColor 且四边颜色不一致的 border-radius: 50% 会退化为尖角方形；改为显式令牌色 + 半圆裁剪圆弧，双引擎均为平滑圆环。 */
.fmp-ui-button__spinner {
  position: relative;
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  animation: fmp-ui-button-spin 0.8s linear infinite;
}
.fmp-ui-button__spinner-track {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border: 2px solid var(--fmp-ui-btn-spinner-color, rgb(51, 54, 57));
  border-radius: 50%;
  opacity: 0.24;
}
.fmp-ui-button__spinner-clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 7px;
  height: 14px;
  overflow: hidden;
}
.fmp-ui-button__spinner-arc {
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border: 2px solid var(--fmp-ui-btn-spinner-color, rgb(51, 54, 57));
  border-radius: 50%;
}
@keyframes fmp-ui-button-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
