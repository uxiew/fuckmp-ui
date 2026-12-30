<template fmp-mode="native">
  <view class="fmp-ui-rate" :class="{ 'fmp-ui-rate--disabled': isDisabled, 'fmp-ui-rate--readonly': props.readonly }">
    <view v-for="star in props.count" :key="star" class="fmp-ui-rate__item"
      :class="[
        {
          'fmp-ui-rate__item--active': star <= value,
          'fmp-ui-rate__item--pop-a': lastTapped === star && popPhase === 1,
          'fmp-ui-rate__item--pop-b': lastTapped === star && popPhase === 2
        }
      ]"
      :style="star <= value ? activeStarStyle : inactiveStarStyle"
      @tap="selectStar(star)">
      <text class="fmp-ui-rate__glyph">★</text>
      <view v-if="props.allowHalf && value >= star - 0.5 && value < star" class="fmp-ui-rate__half" :style="activeColorStyle">
        <text class="fmp-ui-rate__glyph">★</text>
      </view>
      <view v-if="props.allowHalf && !props.readonly && !isDisabled" class="fmp-ui-rate__left-zone"
        @tap.stop="selectHalf(star)" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { RateProps } from './types'

defineOptions({ name: 'NRate' })

const props = withDefaults(defineProps<RateProps>(), {
  count: 5,
  allowHalf: false,
  readonly: false,
  disabled: false,
  clearable: false,
  color: ''
})

const value = defineModel<number>('value', { default: 0 })
const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)

const lastTapped = ref(0)
const popPhase = ref(0)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))

const sizePx = computed(() => {
  if (typeof props.size === 'number') return props.size + 'px'
  const effectiveSize = props.size || (formItem ? formItem.size.value : 'medium') || 'medium'
  if (effectiveSize === 'small') return '16px'
  if (effectiveSize === 'large') return '24px'
  return '20px'
})

const activeColorStyle = computed(() => (props.color ? 'color: ' + props.color + ';' : ''))

const activeStarStyle = computed(() =>
  'font-size: ' + sizePx.value + ';' + (props.color ? ' color: ' + props.color + ';' : '')
)

const inactiveStarStyle = computed(() => 'font-size: ' + sizePx.value + ';')

function triggerPop(star: number) {
  lastTapped.value = star
  popPhase.value = popPhase.value === 1 ? 2 : 1
}

function selectHalf(star: number) {
  if (props.readonly || isDisabled.value) return
  const target = star - 0.5
  value.value = props.clearable && value.value === target ? 0 : target
  triggerPop(star)
  if (formItem) formItem.notifyChange()
}

function selectStar(star: number) {
  if (props.readonly || isDisabled.value) return
  value.value = props.clearable && value.value === star ? 0 : star
  triggerPop(star)
  if (formItem) formItem.notifyChange()
}
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-rate {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  column-gap: 6px;
}
.fmp-ui-rate--disabled {
  opacity: 0.5;
}
.fmp-ui-rate__item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  color: var(--fmp-ui-rate-rail-color, rgb(224, 224, 230));
  transition:
    color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-rate__item--active {
  color: var(--fmp-ui-rate-color, #f0a020);
}
.fmp-ui-rate__item--pop-a {
  animation: fmp-ui-rate-pop-a 0.26s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-rate__item--pop-b {
  animation: fmp-ui-rate-pop-b 0.26s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
@keyframes fmp-ui-rate-pop-a {
  0% { transform: scale(1); }
  45% { transform: scale(1.24); }
  100% { transform: scale(1); }
}
@keyframes fmp-ui-rate-pop-b {
  0% { transform: scale(1); }
  45% { transform: scale(1.24); }
  100% { transform: scale(1); }
}
.fmp-ui-rate__glyph {
  line-height: 1;
}
.fmp-ui-rate__half {
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  overflow: hidden;
  color: var(--fmp-ui-rate-color, #f0a020);
}
.fmp-ui-rate__left-zone {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 50%;
}
</style>
