<template
  fmp-mode="native"
  :fmp-host-style="props.last ? 'flex: 0 0 auto;' : 'flex: 1 1 0%;'"
>
  <view
    class="fmp-ui-timeline-item"
    :class="[
      'fmp-ui-timeline-item--' + mergedSize,
      'fmp-ui-timeline-item--' + (props.type || 'default'),
      {
        'fmp-ui-timeline-item--horizontal': isHorizontal,
        'fmp-ui-timeline-item--dashed': props.lineType === 'dashed',
        'fmp-ui-timeline-item--last': props.last
      }
    ]"
  >
    <view class="fmp-ui-timeline-item__rail">
      <view
        class="fmp-ui-timeline-item__circle"
        :style="circleStyle"
      >
        <slot name="icon" />
      </view>
      <view v-if="!props.last" class="fmp-ui-timeline-item__line" />
    </view>
    <view class="fmp-ui-timeline-item__body">
      <view class="fmp-ui-timeline-item__header">
        <text v-if="props.title" class="fmp-ui-timeline-item__title">{{ props.title }}</text>
        <slot name="header" />
      </view>
      <view class="fmp-ui-timeline-item__content">
        <text v-if="props.content" class="fmp-ui-timeline-item__content-text">{{ props.content }}</text>
        <slot />
      </view>
      <view class="fmp-ui-timeline-item__footer">
        <text v-if="props.time" class="fmp-ui-timeline-item__time">{{ props.time }}</text>
        <slot name="footer" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { TimelineContext, TimelineSize } from '../timeline/types'
import type { TimelineItemProps } from './types'

defineOptions({ name: 'NTimelineItem' })

const props = withDefaults(defineProps<TimelineItemProps>(), {
  type: 'default',
  title: '',
  content: '',
  time: '',
  lineType: 'default',
  color: '',
  last: false
})

const timeline = inject<TimelineContext | null>('fmp-ui-timeline', null)

const isHorizontal = computed(() => (timeline ? Boolean(timeline.horizontal.value) : false))
const mergedSize = computed<TimelineSize>(() => (timeline ? timeline.size.value : 'medium'))

const circleStyle = computed(() => {
  const parts: string[] = []
  const customSize = timeline ? Number(timeline.iconSize.value) : 0
  if (customSize > 0) {
    parts.push(`width: ${customSize}px`, `height: ${customSize}px`)
  }
  if (props.color) {
    parts.push(`border-color: ${props.color}`)
  }
  return parts.length ? parts.join('; ') + ';' : ''
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-timeline-item {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  box-sizing: border-box;
}
.fmp-ui-timeline-item--horizontal {
  flex-direction: column;
  padding-right: 12px;
}
.fmp-ui-timeline-item--last.fmp-ui-timeline-item--horizontal {
  padding-right: 0;
}
.fmp-ui-timeline-item__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 10px;
}
.fmp-ui-timeline-item--horizontal .fmp-ui-timeline-item__rail {
  flex-direction: row;
  margin-right: 0;
  margin-bottom: 6px;
}
.fmp-ui-timeline-item__circle {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border: 2px solid rgb(208, 208, 214);
  border-radius: 999px;
  background: var(--fmp-ui-surface, #ffffff);
  transition: border-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-timeline-item--large .fmp-ui-timeline-item__circle {
  width: 18px;
  height: 18px;
}
.fmp-ui-timeline-item--horizontal .fmp-ui-timeline-item__circle {
  margin-top: 0;
}
.fmp-ui-timeline-item--success .fmp-ui-timeline-item__circle {
  border-color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-timeline-item--info .fmp-ui-timeline-item__circle {
  border-color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-timeline-item--warning .fmp-ui-timeline-item__circle {
  border-color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-timeline-item--error .fmp-ui-timeline-item__circle {
  border-color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-timeline-item__line {
  flex: 1;
  width: 0;
  min-height: 20px;
  margin-top: 4px;
  border-left: 2px solid rgb(224, 224, 230);
}
.fmp-ui-timeline-item--dashed .fmp-ui-timeline-item__line {
  border-left-style: dashed;
}
.fmp-ui-timeline-item--horizontal .fmp-ui-timeline-item__line {
  width: auto;
  min-width: 28px;
  min-height: 0;
  margin-top: 0;
  margin-left: 6px;
  border-top: 2px solid rgb(224, 224, 230);
  border-left: 0;
}
.fmp-ui-timeline-item--horizontal.fmp-ui-timeline-item--dashed .fmp-ui-timeline-item__line {
  border-top-style: dashed;
}
.fmp-ui-timeline-item__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding-bottom: 16px;
}
.fmp-ui-timeline-item--last .fmp-ui-timeline-item__body,
.fmp-ui-timeline-item--horizontal .fmp-ui-timeline-item__body {
  padding-bottom: 0;
}
.fmp-ui-timeline-item__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}
.fmp-ui-timeline-item--large .fmp-ui-timeline-item__title {
  font-size: 15px;
}
.fmp-ui-timeline-item__content-text {
  margin-top: 3px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1.45;
}
.fmp-ui-timeline-item__time {
  margin-top: 4px;
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
  font-size: 12px;
  line-height: 1.35;
}
</style>
