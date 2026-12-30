<template
  fmp-mode="native"
  fmp-host-style-expr="props.type === 'circle' || props.type === 'dashboard' ? 'display: flex; flex: 0 0 auto; width: auto;' : 'display: block; width: 100%;'"
>
  <view v-if="props.type === 'circle' || props.type === 'dashboard'" class="fmp-ui-progress-ring" :style="ringOuterStyle">
    <view class="fmp-ui-progress-ring__inner" :style="ringInnerStyle">
      <slot v-if="slots.default" />
      <text v-else-if="props.showIndicator" class="fmp-ui-progress-ring__text">
        {{ clamped }}{{ props.unit }}
      </text>
    </view>
  </view>
  <view v-else class="fmp-ui-progress" :class="[
    'fmp-ui-progress--' + props.status,
    { 'fmp-ui-progress--processing': props.processing }
  ]">
    <view class="fmp-ui-progress__rail" :style="lineRailStyle">
      <view class="fmp-ui-progress__fill" :style="lineFillStyle">
        <view v-if="props.processing && clamped > 0" class="fmp-ui-progress__sweep" />
        <text v-if="props.showIndicator && props.indicatorPlacement === 'inside'" class="fmp-ui-progress__inside-text">
          {{ clamped }}{{ props.unit }}
        </text>
      </view>
    </view>
    <view v-if="slots.default" class="fmp-ui-progress__custom">
      <slot />
    </view>
    <text v-else-if="props.showIndicator && props.indicatorPlacement !== 'inside'" class="fmp-ui-progress__text">
      {{ clamped }}{{ props.unit }}
    </text>
  </view>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { ProgressProps } from './types'

defineOptions({ name: 'NProgress' })

const props = withDefaults(defineProps<ProgressProps>(), {
  type: 'line',
  percentage: 0,
  status: 'default',
  processing: false,
  indicatorPlacement: 'outside',
  showIndicator: true,
  height: 8,
  strokeWidth: 7,
  color: '',
  railColor: '',
  unit: '%',
  gapDegree: 75
})

const slots = useSlots()

const clamped = computed(() => {
  const raw = props.percentage ?? 0
  return Math.max(0, Math.min(100, raw))
})

const effectiveHeight = computed(() =>
  props.indicatorPlacement === 'inside' && props.height <= 8 ? 16 : props.height
)

const resolvedFillColor = computed(() => {
  if (props.color) return props.color
  if (props.status === 'success') return 'var(--fmp-ui-success-color, #18a058)'
  if (props.status === 'warning') return 'var(--fmp-ui-warning-color, #f0a020)'
  if (props.status === 'error') return 'var(--fmp-ui-error-color, #d03050)'
  return 'var(--fmp-ui-info-color, #2080f0)'
})

const resolvedRailColor = computed(() => props.railColor || 'rgb(235, 235, 235)')

const lineRailStyle = computed(() =>
  `height: ${effectiveHeight.value}px; border-radius: ${effectiveHeight.value / 2}px; background: ${resolvedRailColor.value};`
)

const lineFillStyle = computed(() =>
  `width: ${clamped.value}%; border-radius: ${effectiveHeight.value / 2}px; background: ${resolvedFillColor.value};`
)

const ringOuterStyle = computed(() => {
  const fill = resolvedFillColor.value
  const track = resolvedRailColor.value
  if (props.type === 'dashboard') {
    const gap = Math.max(0, Math.min(180, props.gapDegree || 75))
    const startDeg = 180 + gap / 2
    const totalArc = 360 - gap
    const activeArc = Math.round(((clamped.value / 100) * totalArc) * 100) / 100
    return `background: conic-gradient(from ${startDeg}deg, ${fill} 0deg ${activeArc}deg, ${track} ${activeArc}deg ${totalArc}deg, transparent ${totalArc}deg 360deg);`
  }
  const sweepDeg = Math.round(((clamped.value / 100) * 360) * 100) / 100
  return `background: conic-gradient(from 0deg, ${fill} 0deg ${sweepDeg}deg, ${track} ${sweepDeg}deg 360deg);`
})

const ringInnerStyle = computed(() => {
  const thickness = Math.max(4, Math.min(24, Math.round((props.strokeWidth || 7) * 1.15)))
  const innerDiameter = 104 - thickness * 2
  return `width: ${innerDiameter}px; height: ${innerDiameter}px;`
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-progress { display: flex; align-items: center; column-gap: 8px; width: 100%; }
.fmp-ui-progress__rail {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  background: rgb(235, 235, 235);
}
.fmp-ui-progress__fill {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  box-sizing: border-box;
  height: 100%;
  overflow: hidden;
  background: var(--fmp-ui-info-color, #2080f0);
  transition:
    width 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-progress__sweep {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.34);
  animation: fmp-ui-progress-sweep 2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) infinite;
}
@keyframes fmp-ui-progress-sweep {
  0% { opacity: 0.7; transform: translateX(-100%); }
  65% { opacity: 0.15; transform: translateX(0); }
  100% { opacity: 0; transform: translateX(0); }
}
.fmp-ui-progress__inside-text {
  position: relative;
  z-index: 1;
  padding: 0 6px;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}
.fmp-ui-progress__text {
  min-width: 36px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 14px;
}
.fmp-ui-progress__custom {
  flex-shrink: 0;
  font-size: 13px;
}
.fmp-ui-progress-ring {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 104px;
  height: 104px;
  border-radius: 50%;
}
.fmp-ui-progress-ring__inner {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--fmp-ui-surface, #fff);
}
.fmp-ui-progress-ring__text {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 18px;
  font-weight: 600;
}
</style>
