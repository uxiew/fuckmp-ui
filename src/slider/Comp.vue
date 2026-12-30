<template fmp-mode="native">
  <view class="fmp-ui-slider" :class="{ 'fmp-ui-slider--disabled': isDisabled }">
    <slider class="fmp-ui-slider__control"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      :value="value"
      :disabled="isDisabled"
      :activeColor="props.activeColor"
      :backgroundColor="props.backgroundColor"
      :block-size="props.blockSize"
      @changing="onSliding"
      @change="onSlideChange" />
    <view v-if="props.showTooltip" class="fmp-ui-slider__badge" :class="{ 'fmp-ui-slider__badge--dragging': dragging }">
      <text class="fmp-ui-slider__badge-text">{{ value }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { SliderProps } from './types'

defineOptions({ name: 'NSlider' })

const props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showTooltip: false,
  activeColor: '#18a058',
  backgroundColor: '#e0e0e6',
  blockSize: 18
})

const value = defineModel<number>('value', { default: 0 })
const emit = defineEmits<{ change: [val: number] }>()

const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)
const dragging = ref(false)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))

function clampValue(raw: number): number {
  const num = Number.isFinite(raw) ? raw : props.min
  if (num < props.min) return props.min
  if (num > props.max) return props.max
  return num
}

function onSliding(event: { detail?: { value?: number } }) {
  if (isDisabled.value) return
  dragging.value = true
  const next = clampValue(Number(event?.detail?.value ?? value.value))
  value.value = next
}

function onSlideChange(event: { detail?: { value?: number } }) {
  if (isDisabled.value) return
  dragging.value = false
  const next = clampValue(Number(event?.detail?.value ?? value.value))
  value.value = next
  emit('change', next)
  if (formItem) formItem.notifyChange()
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-slider {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 10px;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-slider--disabled {
  opacity: 0.55;
}
.fmp-ui-slider__control {
  flex: 1;
  margin: 6px 4px;
}
.fmp-ui-slider__badge {
  min-width: 34px;
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(24, 160, 88, 0.12);
  color: var(--fmp-ui-primary-color, #18a058);
  text-align: center;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-slider__badge--dragging {
  background: var(--fmp-ui-primary-color, #18a058);
  color: #fff;
  transform: scale(1.08);
}
.fmp-ui-slider__badge-text {
  font-size: 12px;
  font-weight: 600;
}
</style>
