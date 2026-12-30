<template fmp-mode="native">
  <scroll-view
    class="fmp-ui-scrollbar"
    :scroll-y="!props.xScrollable"
    :scroll-x="props.xScrollable"
    :scroll-top="targetTop"
    :scroll-left="targetLeft"
    :scroll-with-animation="props.scrollWithAnimation"
    :style="boxStyle"
    @scroll="onNativeScroll"
  >
    <slot />
  </scroll-view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ScrollbarProps, ScrollbarScrollPayload } from './types'

defineOptions({ name: 'NScrollbar' })

const props = withDefaults(defineProps<ScrollbarProps>(), {
  xScrollable: false,
  maxHeight: '180px',
  scrollWithAnimation: true
})

const emit = defineEmits<{
  scroll: [payload: ScrollbarScrollPayload]
}>()

const targetTop = ref(0)
const targetLeft = ref(0)
const lastTop = ref(0)
const lastLeft = ref(0)

const boxStyle = computed(() =>
  !props.xScrollable && props.maxHeight ? `max-height: ${props.maxHeight};` : ''
)

function onNativeScroll(e: { detail?: { scrollTop?: number; scrollLeft?: number } }) {
  const st = Number(e?.detail?.scrollTop) || 0
  const sl = Number(e?.detail?.scrollLeft) || 0
  lastTop.value = st
  lastLeft.value = sl
  emit('scroll', { scrollTop: st, scrollLeft: sl })
}

function scrollTo(opts: { top?: number; left?: number }) {
  if (typeof opts?.top === 'number') {
    const nextT = Math.max(0, opts.top)
    targetTop.value = nextT === targetTop.value ? nextT + 0.01 : nextT
    lastTop.value = nextT
  }
  if (typeof opts?.left === 'number') {
    const nextL = Math.max(0, opts.left)
    targetLeft.value = nextL === targetLeft.value ? nextL + 0.01 : nextL
    lastLeft.value = nextL
  }
}

function scrollBy(opts: { top?: number; left?: number }) {
  scrollTo({
    top: typeof opts?.top === 'number' ? lastTop.value + opts.top : undefined,
    left: typeof opts?.left === 'number' ? lastLeft.value + opts.left : undefined
  })
}

defineExpose({ scrollTo, scrollBy })
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-scrollbar {
  width: 100%;
  box-sizing: border-box;
}
</style>
