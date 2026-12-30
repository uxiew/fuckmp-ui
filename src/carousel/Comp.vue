<template fmp-mode="native">
  <view
    class="fmp-ui-carousel"
    :style="containerStyle"
  >
    <swiper
      v-if="normalizedSlides.length > 0"
      class="fmp-ui-carousel__swiper"
      :current="clampedIndex"
      :autoplay="props.autoplay"
      :interval="props.interval"
      :duration="props.duration"
      :circular="props.loop"
      :vertical="props.direction === 'vertical'"
      :disable-touch="!props.touchable"
      :indicator-dots="false"
      @change="onSwiperChange"
    >
      <swiper-item
        v-for="(slide, idx) in normalizedSlides"
        :key="slide.key"
        class="fmp-ui-carousel__item"
        @tap="onSlideTap(idx)"
      >
        <view
          class="fmp-ui-carousel__card"
          :style="slide.bgStyle"
        >
          <image
            v-if="slide.src"
            class="fmp-ui-carousel__image"
            :src="slide.src"
            mode="aspectFill"
          />
          <view v-if="slide.title || slide.description" class="fmp-ui-carousel__caption">
            <text v-if="slide.title" class="fmp-ui-carousel__title">{{ slide.title }}</text>
            <text v-if="slide.description" class="fmp-ui-carousel__desc">{{ slide.description }}</text>
          </view>
        </view>
      </swiper-item>
    </swiper>
    <view v-else class="fmp-ui-carousel__fallback">
      <slot />
    </view>

    <view
      v-if="props.showArrow && normalizedSlides.length > 1"
      class="fmp-ui-carousel__arrows"
    >
      <view
        class="fmp-ui-carousel__arrow fmp-ui-carousel__arrow--prev"
        hover-class="fmp-ui-carousel__arrow--pressed"
        :hover-stay-time="120"
        @tap.stop="prev"
      >
        <text class="fmp-ui-carousel__arrow-icon">‹</text>
      </view>
      <view
        class="fmp-ui-carousel__arrow fmp-ui-carousel__arrow--next"
        hover-class="fmp-ui-carousel__arrow--pressed"
        :hover-stay-time="120"
        @tap.stop="next"
      >
        <text class="fmp-ui-carousel__arrow-icon">›</text>
      </view>
      <slot name="arrow" />
    </view>

    <view
      v-if="props.showDots && normalizedSlides.length > 1"
      class="fmp-ui-carousel__dots"
      :class="[
        'fmp-ui-carousel__dots--' + (props.dotPlacement || 'bottom'),
        'fmp-ui-carousel__dots--' + (props.dotType || 'dot')
      ]"
    >
      <view
        v-for="(slide, idx) in normalizedSlides"
        :key="slide.key"
        class="fmp-ui-carousel__dot"
        :class="{ 'fmp-ui-carousel__dot--active': idx === clampedIndex }"
        @tap.stop="to(idx)"
      />
      <slot name="dots" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CarouselProps } from './types'

defineOptions({ name: 'NCarousel' })

const props = withDefaults(defineProps<CarouselProps>(), {
  slides: () => [],
  autoplay: false,
  interval: 5000,
  duration: 320,
  loop: true,
  direction: 'horizontal',
  showDots: true,
  dotType: 'dot',
  dotPlacement: 'bottom',
  showArrow: false,
  height: '180px',
  borderRadius: '8px',
  touchable: true
})

const currentIndex = defineModel<number>('currentIndex', { default: 0 })
const emit = defineEmits<{
  change: [currentIndex: number]
  slideClick: [index: number]
}>()

const normalizedSlides = computed(() => {
  const palette = ['#18a058', '#2080f0', '#f0a020', '#d03050']
  return (props.slides || []).map((slide, idx) => ({
    key: slide.key ?? idx,
    src: slide.src ?? '',
    title: slide.title ?? '',
    description: slide.description ?? '',
    bgStyle: `background: ${slide.background || palette[idx % 4]};`
  }))
})

const clampedIndex = computed(() => {
  const total = normalizedSlides.value.length
  if (total === 0) return 0
  const raw = Math.floor(currentIndex.value || 0)
  return Math.min(total - 1, Math.max(0, raw))
})

const containerStyle = computed(
  () => `height: ${props.height || '180px'}; border-radius: ${props.borderRadius || '8px'};`
)

function to(targetIndex: number) {
  const total = normalizedSlides.value.length
  if (total <= 1) return
  let nextIdx = targetIndex
  if (props.loop) {
    nextIdx = ((targetIndex % total) + total) % total
  } else {
    nextIdx = Math.min(total - 1, Math.max(0, targetIndex))
  }
  const prevIdx = clampedIndex.value
  if (nextIdx === prevIdx) return
  currentIndex.value = nextIdx
  emit('change', nextIdx)
}

function prev() {
  to(clampedIndex.value - 1)
}

function next() {
  to(clampedIndex.value + 1)
}

function onSwiperChange(e: { detail?: { current?: number } }) {
  const nextIdx = typeof e?.detail?.current === 'number' ? e.detail.current : 0
  const prevIdx = clampedIndex.value
  if (nextIdx === prevIdx) return
  currentIndex.value = nextIdx
  emit('change', nextIdx)
}

function onSlideTap(idx: number) {
  emit('slideClick', idx)
}

defineExpose({ prev, next, to })
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-carousel {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  overflow: hidden;
  background: var(--fmp-ui-surface-embedded, #f4f4f8);
}
.fmp-ui-carousel__swiper {
  width: 100%;
  height: 100%;
}
.fmp-ui-carousel__item {
  width: 100%;
  height: 100%;
}
.fmp-ui-carousel__card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}
.fmp-ui-carousel__image {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.fmp-ui-carousel__caption {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  padding: 16px 16px 28px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.42) 100%);
}
.fmp-ui-carousel__title {
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
}
.fmp-ui-carousel__desc {
  margin-top: 4px;
  color: rgba(255, 255, 255, 0.86);
  font-size: 12px;
  line-height: 1.4;
}
.fmp-ui-carousel__fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
.fmp-ui-carousel__arrows {
  position: absolute;
  top: 50%;
  right: 10px;
  left: 10px;
  z-index: 2;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  transform: translateY(-50%);
}
.fmp-ui-carousel__arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.24);
  color: #ffffff;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-carousel__arrow--pressed {
  background: rgba(255, 255, 255, 0.42);
  transform: scale(0.92);
}
.fmp-ui-carousel__arrow-icon {
  font-size: 18px;
  font-weight: 600;
  line-height: 1;
}
.fmp-ui-carousel__dots {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.fmp-ui-carousel__dots--bottom {
  right: 0;
  bottom: 10px;
  left: 0;
  flex-direction: row;
}
.fmp-ui-carousel__dots--top {
  top: 10px;
  right: 0;
  left: 0;
  flex-direction: row;
}
.fmp-ui-carousel__dots--left {
  top: 0;
  bottom: 0;
  left: 10px;
  flex-direction: column;
}
.fmp-ui-carousel__dots--right {
  top: 0;
  right: 10px;
  bottom: 0;
  flex-direction: column;
}
.fmp-ui-carousel__dot {
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.42);
  transition:
    width 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    height 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-carousel__dot--active {
  background: #ffffff;
  transform: scale(1.12);
}
.fmp-ui-carousel__dots--line .fmp-ui-carousel__dot {
  width: 16px;
  height: 4px;
  border-radius: 2px;
}
.fmp-ui-carousel__dots--line .fmp-ui-carousel__dot--active {
  width: 24px;
  background: #ffffff;
  transform: none;
}
.fmp-ui-carousel__dots--left.fmp-ui-carousel__dots--line .fmp-ui-carousel__dot,
.fmp-ui-carousel__dots--right.fmp-ui-carousel__dots--line .fmp-ui-carousel__dot {
  width: 4px;
  height: 16px;
}
.fmp-ui-carousel__dots--left.fmp-ui-carousel__dots--line .fmp-ui-carousel__dot--active,
.fmp-ui-carousel__dots--right.fmp-ui-carousel__dots--line .fmp-ui-carousel__dot--active {
  width: 4px;
  height: 24px;
}
</style>
