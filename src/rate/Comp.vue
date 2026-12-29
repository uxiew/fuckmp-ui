<template fmp-mode="native">
  <view class="fmp-ui-rate" :class="{ 'fmp-ui-rate--disabled': props.disabled, 'fmp-ui-rate--readonly': props.readonly }">
    <view v-for="star in props.count" :key="star" class="fmp-ui-rate__item"
      :class="{ 'fmp-ui-rate__item--active': star <= value }"
      :style="star <= value ? activeStarStyle : inactiveStarStyle"
      @tap="selectStar(star)">
      <text class="fmp-ui-rate__glyph">★</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RateProps } from './types'

defineOptions({ name: 'NRate' })

const props = withDefaults(defineProps<RateProps>(), {
  count: 5,
  size: 'medium',
  readonly: false,
  disabled: false,
  clearable: false,
  color: ''
})

const value = defineModel<number>('value', { default: 0 })

const sizePx = computed(() => {
  if (typeof props.size === 'number') return props.size + 'px'
  if (props.size === 'small') return '16px'
  if (props.size === 'large') return '24px'
  return '20px'
})

const activeStarStyle = computed(() =>
  'font-size: ' + sizePx.value + ';' + (props.color ? ' color: ' + props.color + ';' : '')
)

const inactiveStarStyle = computed(() => 'font-size: ' + sizePx.value + ';')

function selectStar(star: number) {
  if (props.readonly || props.disabled) return
  if (props.clearable && value.value === star) {
    value.value = 0
  } else {
    value.value = star
  }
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
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  color: var(--fmp-ui-rate-rail-color, rgb(224, 224, 230));
}
.fmp-ui-rate__item--active {
  color: var(--fmp-ui-rate-color, #f0a020);
}
.fmp-ui-rate__glyph {
  line-height: 1;
}
</style>
