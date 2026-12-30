<template fmp-mode="native">
  <view
    class="fmp-ui-back-top"
    :class="{ 'fmp-ui-back-top--visible': isVisible }"
    :style="positionStyle"
    hover-class="fmp-ui-back-top--pressed"
    :hover-stay-time="140"
    @tap="handleTap"
  >
    <text class="fmp-ui-back-top__icon">↑</text>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BackTopProps } from './types'

defineOptions({ name: 'NBackTop' })

const props = withDefaults(defineProps<BackTopProps>(), {
  visibilityHeight: 180,
  scrollTop: 0,
  right: 24,
  bottom: 40,
  duration: 300
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{
  click: []
  updateShow: [visible: boolean]
}>()

const isVisible = computed(() => {
  if (show.value) return true
  return Number(props.scrollTop) >= Number(props.visibilityHeight)
})

const positionStyle = computed(
  () => `right: ${Number(props.right)}px; bottom: ${Number(props.bottom)}px;`
)

function handleTap() {
  if (!isVisible.value) return
  const g = globalThis as {
    wx?: { pageScrollTo?: (opts: { scrollTop: number; duration: number }) => void }
  }
  g.wx?.pageScrollTo?.({
    scrollTop: 0,
    duration: Math.max(0, Number(props.duration))
  })
  if (show.value) {
    show.value = false
  }
  emit('updateShow', false)
  emit('click')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-back-top {
  position: fixed;
  z-index: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 44px;
  height: 44px;
  padding: 0 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: 22px;
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  opacity: 0;
  transform: scale(0.75) translate3d(0, 10px, 0);
  transition:
    opacity 0.24s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.24s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-back-top--visible {
  opacity: 1;
  transform: scale(1) translate3d(0, 0, 0);
}
.fmp-ui-back-top--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
  transform: scale(0.94) translate3d(0, 0, 0);
}
.fmp-ui-back-top__icon {
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
}
</style>
