<template fmp-mode="native">
  <view
    class="fmp-ui-image"
    :class="{
      'fmp-ui-image--round': props.round,
      'fmp-ui-image--previewable': canPreview
    }"
    :style="wrapperStyle"
    @tap="handleTap"
  >
    <image
      v-if="activeSrc && !hasFailed"
      class="fmp-ui-image__img"
      :class="{ 'fmp-ui-image__img--loaded': isLoaded }"
      :src="activeSrc"
      :mode="wechatImageMode"
      :lazy-load="props.lazy"
      @load="handleLoad"
      @error="handleError"
    />

    <view v-if="!isLoaded && !hasFailed" class="fmp-ui-image__placeholder">
      <text class="fmp-ui-image__placeholder-text">{{ props.alt || '加载中' }}</text>
      <slot name="placeholder" />
    </view>

    <view v-if="hasFailed" class="fmp-ui-image__error">
      <text class="fmp-ui-image__error-icon">!</text>
      <text class="fmp-ui-image__error-text">{{ props.alt || '加载失败' }}</text>
      <slot name="error" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ImageProps } from './types'

defineOptions({ name: 'NImage' })

const props = withDefaults(defineProps<ImageProps>(), {
  src: '',
  fallbackSrc: '',
  previewSrc: '',
  previewDisabled: false,
  objectFit: 'cover',
  width: '120px',
  height: '90px',
  round: false,
  radius: '4px',
  lazy: false,
  alt: ''
})

const emit = defineEmits<{
  load: [detail: unknown]
  error: [detail: unknown]
  click: []
}>()

const isLoaded = ref(false)
const hasFailed = ref(false)
const triedFallback = ref(false)

const activeSrc = computed(() => {
  if (triedFallback.value && props.fallbackSrc) return props.fallbackSrc
  return props.src || props.fallbackSrc || ''
})

watch(
  () => [props.src, props.fallbackSrc],
  ([nextSrc, nextFallback]) => {
    isLoaded.value = false
    triedFallback.value = false
    hasFailed.value = !nextSrc && !nextFallback
  },
  { immediate: true }
)

const wechatImageMode = computed(() => {
  switch (props.objectFit) {
    case 'fill':
      return 'scaleToFill'
    case 'contain':
    case 'scale-down':
      return 'aspectFit'
    case 'none':
      return 'center'
    case 'cover':
    default:
      return 'aspectFill'
  }
})

const wrapperStyle = computed(() => {
  const rawW = props.width
  const rawH = props.height
  const w = rawW === undefined || rawW === '' ? '120px' : typeof rawW === 'number' ? `${rawW}px` : rawW
  const h = rawH === undefined || rawH === '' ? '90px' : typeof rawH === 'number' ? `${rawH}px` : rawH
  const r = props.round ? '9999px' : props.radius || '4px'
  return `width: ${w}; height: ${h}; border-radius: ${r};`
})

const canPreview = computed(
  () => !props.previewDisabled && !hasFailed.value && !!(props.previewSrc || activeSrc.value)
)

function handleLoad(e?: unknown) {
  isLoaded.value = true
  hasFailed.value = false
  const detail = (e as { detail?: unknown } | undefined)?.detail ?? null
  emit('load', detail)
}

function handleError(e?: unknown) {
  if (!triedFallback.value && props.fallbackSrc && props.src && props.fallbackSrc !== props.src) {
    triedFallback.value = true
    isLoaded.value = false
    return
  }
  isLoaded.value = false
  hasFailed.value = true
  const detail = (e as { detail?: unknown } | undefined)?.detail ?? null
  emit('error', detail)
}

function handleTap() {
  emit('click')
  if (!canPreview.value) return
  const targetUrl = props.previewSrc || activeSrc.value
  if (!targetUrl) return
  const g = globalThis as {
    wx?: { previewImage?: (opts: { current: string; urls: string[] }) => void }
  }
  g.wx?.previewImage?.({
    current: targetUrl,
    urls: [targetUrl]
  })
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-image {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
  background: var(--fmp-ui-surface-embedded, rgb(244, 244, 248));
}
.fmp-ui-image__img {
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.28s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-image__img--loaded {
  opacity: 1;
}
.fmp-ui-image__placeholder,
.fmp-ui-image__error {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  background: var(--fmp-ui-surface-embedded, rgb(244, 244, 248));
}
.fmp-ui-image__placeholder-text,
.fmp-ui-image__error-text {
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
  font-size: 12px;
  line-height: 1.3;
}
.fmp-ui-image__error-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
  border-radius: 10px;
  background: rgba(208, 48, 80, 0.12);
  color: var(--fmp-ui-error-color, #d03050);
  font-size: 12px;
  font-weight: 700;
}
</style>
