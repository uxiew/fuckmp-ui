<template fmp-mode="native">
  <view class="fmp-ui-switch" :class="[
    'fmp-ui-switch--' + props.size,
    {
      'fmp-ui-switch--checked': isChecked,
      'fmp-ui-switch--pressed': pressing && props.rubberBand && !props.disabled && !props.loading,
      'fmp-ui-switch--disabled': props.disabled,
      'fmp-ui-switch--round': props.round,
      'fmp-ui-switch--loading': props.loading
    }
  ]" @touchstart="onPressStart" @touchend="onPressEnd" @touchcancel="onPressEnd" @tap="toggle">
    <view class="fmp-ui-switch__rail">
      <view class="fmp-ui-switch__content fmp-ui-switch__content--checked">
        <slot name="checked" />
      </view>
      <view class="fmp-ui-switch__content fmp-ui-switch__content--unchecked">
        <slot name="unchecked" />
      </view>
      <view class="fmp-ui-switch__button">
        <view v-if="props.loading" class="fmp-ui-switch__spinner">
          <view class="fmp-ui-switch__spinner-track" />
          <view class="fmp-ui-switch__spinner-clip">
            <view class="fmp-ui-switch__spinner-arc" />
          </view>
        </view>
        <slot v-else name="icon" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SwitchProps, SwitchValue } from './types'

defineOptions({ name: 'NSwitch' })

const props = withDefaults(defineProps<SwitchProps>(), {
  disabled: false,
  loading: false,
  round: true,
  rubberBand: true,
  checkedValue: true,
  uncheckedValue: false,
  size: 'medium'
})
const value = defineModel<SwitchValue>('value', { default: false })
const emit = defineEmits<{ change: [val: SwitchValue] }>()

const pressing = ref(false)
const isChecked = computed(() => value.value === props.checkedValue)

function onPressStart() {
  if (props.disabled || props.loading || !props.rubberBand) return
  pressing.value = true
}

function onPressEnd() {
  pressing.value = false
}

function toggle() {
  pressing.value = false
  if (props.disabled || props.loading) return
  const nextVal = isChecked.value ? props.uncheckedValue : props.checkedValue
  value.value = nextVal
  emit('change', nextVal)
}
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-switch { display: inline-flex; align-items: center; }
.fmp-ui-switch__rail {
  position: relative;
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
  overflow: hidden;
  min-width: 40px;
  height: 22px;
  border-radius: 3px;
  background: rgb(219, 219, 223);
  transition:
    background-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    box-shadow 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-switch--round .fmp-ui-switch__rail { border-radius: 11px; }
.fmp-ui-switch--small .fmp-ui-switch__rail { min-width: 32px; height: 18px; }
.fmp-ui-switch--small.fmp-ui-switch--round .fmp-ui-switch__rail { border-radius: 9px; }
.fmp-ui-switch--large .fmp-ui-switch__rail { min-width: 48px; height: 26px; }
.fmp-ui-switch--large.fmp-ui-switch--round .fmp-ui-switch__rail { border-radius: 13px; }
.fmp-ui-switch--checked .fmp-ui-switch__rail { background: var(--fmp-ui-primary-color, #18a058); }

.fmp-ui-switch__content {
  box-sizing: border-box;
  color: #fff;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  transition: opacity 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-switch__content:empty { display: none; }
.fmp-ui-switch__content--checked {
  padding: 0 24px 0 7px;
  opacity: 0;
}
.fmp-ui-switch__content--unchecked {
  padding: 0 7px 0 24px;
  opacity: 1;
}
.fmp-ui-switch--checked .fmp-ui-switch__content--checked { opacity: 1; }
.fmp-ui-switch--checked .fmp-ui-switch__content--unchecked { opacity: 0; }

.fmp-ui-switch__button {
  position: absolute;
  top: 2px;
  left: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 3px;
  background: #fff;
  box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.24);
  transition:
    left 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    width 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-switch--round .fmp-ui-switch__button { border-radius: 9px; }
.fmp-ui-switch--small .fmp-ui-switch__button { width: 14px; height: 14px; }
.fmp-ui-switch--small.fmp-ui-switch--round .fmp-ui-switch__button { border-radius: 7px; }
.fmp-ui-switch--large .fmp-ui-switch__button { width: 22px; height: 22px; }
.fmp-ui-switch--large.fmp-ui-switch--round .fmp-ui-switch__button { border-radius: 11px; }

.fmp-ui-switch--checked .fmp-ui-switch__button { left: calc(100% - 20px); }
.fmp-ui-switch--small.fmp-ui-switch--checked .fmp-ui-switch__button { left: calc(100% - 16px); }
.fmp-ui-switch--large.fmp-ui-switch--checked .fmp-ui-switch__button { left: calc(100% - 24px); }

/* Naive UI 标志性 rubber-band 橡皮筋按压滑块拉宽动效 (+6px) */
.fmp-ui-switch--pressed .fmp-ui-switch__button { width: 24px; }
.fmp-ui-switch--small.fmp-ui-switch--pressed .fmp-ui-switch__button { width: 20px; }
.fmp-ui-switch--large.fmp-ui-switch--pressed .fmp-ui-switch__button { width: 28px; }
.fmp-ui-switch--checked.fmp-ui-switch--pressed .fmp-ui-switch__button { left: calc(100% - 26px); }
.fmp-ui-switch--small.fmp-ui-switch--checked.fmp-ui-switch--pressed .fmp-ui-switch__button { left: calc(100% - 22px); }
.fmp-ui-switch--large.fmp-ui-switch--checked.fmp-ui-switch--pressed .fmp-ui-switch__button { left: calc(100% - 30px); }

.fmp-ui-switch--disabled { opacity: 0.5; }

/* Skyline 安全全等边轨道 + 半圆裁剪圆弧 spinner */
.fmp-ui-switch__spinner {
  position: relative;
  width: 12px;
  height: 12px;
  animation: fmp-ui-switch-spin 0.8s linear infinite;
}
.fmp-ui-switch__spinner-track {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 1.5px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
  opacity: 0.22;
}
.fmp-ui-switch__spinner-clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 6px;
  height: 12px;
  overflow: hidden;
}
.fmp-ui-switch__spinner-arc {
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 1.5px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
}
@keyframes fmp-ui-switch-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
