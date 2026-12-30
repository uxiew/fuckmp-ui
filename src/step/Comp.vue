<template fmp-mode="native" fmp-host-style-expr="props.last ? 'flex: 0 0 auto;' : 'flex: 1 1 0%;'">
  <view class="fmp-ui-step" :class="[
    'fmp-ui-step--' + mergedSize,
    'fmp-ui-step--' + resolvedStatus,
    {
      'fmp-ui-step--vertical': isVertical,
      'fmp-ui-step--clickable': isClickable,
      'fmp-ui-step--disabled': props.disabled,
      'fmp-ui-step--last': props.last
    }
  ]" @tap="onStepTap">
    <view class="fmp-ui-step__rail">
      <view class="fmp-ui-step__circle">
        <text class="fmp-ui-step__indicator">{{ indicatorText }}</text>
      </view>
      <view v-if="!props.last" class="fmp-ui-step__line" />
    </view>
    <view class="fmp-ui-step__body">
      <view class="fmp-ui-step__header">
        <text v-if="props.title" class="fmp-ui-step__title">{{ props.title }}</text>
        <view v-if="!isVertical && !props.last" class="fmp-ui-step__hline" />
      </view>
      <text v-if="props.description" class="fmp-ui-step__desc">{{ props.description }}</text>
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { StepsContext, StepsSize, StepsStatus } from '../steps/types'
import type { StepProps } from './types'

defineOptions({ name: 'NStep' })

const props = withDefaults(defineProps<StepProps>(), {
  index: 1,
  title: '',
  description: '',
  disabled: false,
  clickable: false,
  last: false
})

const emit = defineEmits<{ click: [index: number] }>()

const steps = inject<StepsContext | null>('fmp-ui-steps', null)

const stepNumber = computed(() => Math.max(1, Math.floor(props.index || 1)))
const isVertical = computed(() => (steps ? Boolean(steps.vertical.value) : false))
const mergedSize = computed<StepsSize>(() => (steps && steps.size.value ? steps.size.value : 'medium'))
const isClickable = computed(() => Boolean(props.clickable) && !props.disabled)

const resolvedStatus = computed<StepsStatus>(() => {
  if (props.status) return props.status
  if (!steps) return 'process'
  const cur = steps.current.value
  const idx = stepNumber.value
  if (idx < cur) return 'finish'
  if (idx === cur) return steps.status.value || 'process'
  return 'wait'
})

const indicatorText = computed(() => {
  const st = resolvedStatus.value
  if (st === 'finish') return '✓'
  if (st === 'error') return '×'
  return String(stepNumber.value)
})

function onStepTap() {
  if (props.disabled) return
  if (props.clickable) {
    if (steps) steps.selectStep(stepNumber.value)
    emit('click', stepNumber.value)
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; }
.fmp-ui-step {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  box-sizing: border-box;
  padding-right: 8px;
}
.fmp-ui-step--last {
  padding-right: 0;
}
.fmp-ui-step--vertical {
  padding-right: 0;
  padding-bottom: 14px;
}
.fmp-ui-step--disabled {
  opacity: 0.45;
}
.fmp-ui-step__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 8px;
}
.fmp-ui-step__circle {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border: 1.5px solid rgb(194, 198, 206);
  border-radius: 50%;
  background: var(--fmp-ui-surface, #fff);
  transition:
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-step--small .fmp-ui-step__circle {
  width: 20px;
  height: 20px;
}
.fmp-ui-step__indicator {
  color: rgb(142, 148, 156);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  transition: color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-step--small .fmp-ui-step__indicator {
  font-size: 11px;
}
.fmp-ui-step--process .fmp-ui-step__circle {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-step--process .fmp-ui-step__indicator {
  color: #fff;
}
.fmp-ui-step--finish .fmp-ui-step__circle {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: rgba(24, 160, 88, 0.1);
}
.fmp-ui-step--finish .fmp-ui-step__indicator {
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-step--error .fmp-ui-step__circle {
  border-color: var(--fmp-ui-error-color, #d03050);
  background: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-step--error .fmp-ui-step__indicator {
  color: #fff;
}
.fmp-ui-step__line {
  display: none;
  width: 1.5px;
  min-height: 22px;
  margin-top: 4px;
  background: rgb(224, 224, 230);
  transition: background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-step--vertical .fmp-ui-step__line {
  display: block;
}
.fmp-ui-step--finish .fmp-ui-step__line {
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-step__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
.fmp-ui-step__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  min-height: 24px;
}
.fmp-ui-step--small .fmp-ui-step__header {
  min-height: 20px;
}
.fmp-ui-step__title {
  color: rgb(31, 34, 37);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-step--wait .fmp-ui-step__title {
  color: rgb(142, 148, 156);
  font-weight: 500;
}
.fmp-ui-step--error .fmp-ui-step__title {
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-step__hline {
  flex: 1;
  height: 1.5px;
  margin-left: 8px;
  background: rgb(224, 224, 230);
  transition: background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-step--finish .fmp-ui-step__hline {
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-step__desc {
  margin-top: 3px;
  color: rgb(118, 124, 130);
  font-size: 11px;
  line-height: 1.35;
}
</style>
