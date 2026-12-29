<template fmp-mode="native">
  <view class="fmp-ui-nav-bar" :class="{ 'fmp-ui-nav-bar--bordered': props.bordered }" :style="barPaddingStyle">
    <view class="fmp-ui-nav-bar__row" :style="rowStyle">
      <view class="fmp-ui-nav-bar__left">
        <view v-if="props.showBack" class="fmp-ui-nav-bar__back" hover-class="fmp-ui-nav-bar__back--pressed" @tap="onBack">
          <view class="fmp-ui-nav-bar__arrow" />
          <text v-if="props.backText" class="fmp-ui-nav-bar__back-text">{{ props.backText }}</text>
        </view>
        <slot name="left" />
      </view>
      <view class="fmp-ui-nav-bar__title-wrap" :style="titleWrapStyle">
        <text v-if="props.title" class="fmp-ui-nav-bar__title">{{ props.title }}</text>
        <slot v-else />
      </view>
      <view class="fmp-ui-nav-bar__right" :style="rightStyle">
        <slot name="right" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { NavBarProps, NavBarWeChatHost } from './types'

defineOptions({ name: 'NNavBar' })

const props = withDefaults(defineProps<NavBarProps>(), {
  title: '',
  backText: '',
  showBack: true,
  bordered: true,
  safeAreaInsetTop: true,
  capsulePadding: true,
  autoNavigateBack: false,
  height: 44
})

const emit = defineEmits<{ back: [] }>()

const statusBarHeight = ref(0)
const capsuleWidth = ref(96)

const barPaddingStyle = computed(() =>
  props.safeAreaInsetTop && statusBarHeight.value > 0
    ? 'padding-top: ' + statusBarHeight.value + 'px;'
    : ''
)

const rowStyle = computed(() =>
  'height: ' + (props.height > 0 ? props.height : 44) + 'px;'
)

const rightStyle = computed(() =>
  props.capsulePadding && capsuleWidth.value > 0
    ? 'padding-right: ' + capsuleWidth.value + 'px;'
    : ''
)

const titleWrapStyle = computed(() =>
  props.capsulePadding && capsuleWidth.value > 0
    ? 'left: 88px; right: ' + (capsuleWidth.value + 8) + 'px;'
    : 'left: 72px; right: 72px;'
)

onMounted(() => {
  const host = (globalThis as unknown as { wx?: NavBarWeChatHost }).wx
  if (!host) return
  const info = host.getWindowInfo ? host.getWindowInfo() : undefined
  if (info && typeof info.statusBarHeight === 'number' && info.statusBarHeight >= 0) {
    statusBarHeight.value = info.statusBarHeight
  }
  const rect = host.getMenuButtonBoundingClientRect ? host.getMenuButtonBoundingClientRect() : undefined
  const winWidth = info && typeof info.windowWidth === 'number' && info.windowWidth > 0 ? info.windowWidth : 375
  if (rect && typeof rect.left === 'number' && rect.left > 0 && rect.left < winWidth) {
    capsuleWidth.value = Math.max(0, Math.round(winWidth - rect.left + 8))
  }
})

function onBack() {
  emit('back')
  if (props.autoNavigateBack) {
    const host = (globalThis as unknown as { wx?: NavBarWeChatHost }).wx
    if (host && host.navigateBack) host.navigateBack({ delta: 1 })
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-nav-bar {
  box-sizing: border-box;
  width: 100%;
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-nav-bar--bordered {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-nav-bar__row {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 0 12px;
}
.fmp-ui-nav-bar__left,
.fmp-ui-nav-bar__right {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 6px;
  min-width: 56px;
  z-index: 1;
}
.fmp-ui-nav-bar__right {
  justify-content: flex-end;
}
.fmp-ui-nav-bar__back {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 4px;
  padding: 6px 4px;
}
.fmp-ui-nav-bar__back--pressed {
  opacity: 0.65;
}
.fmp-ui-nav-bar__arrow {
  box-sizing: border-box;
  width: 9px;
  height: 9px;
  border-left: 2px solid var(--fmp-ui-text-color, rgb(51, 54, 57));
  border-bottom: 2px solid var(--fmp-ui-text-color, rgb(51, 54, 57));
  transform: rotate(45deg);
}
.fmp-ui-nav-bar__back-text {
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-nav-bar__title-wrap {
  position: absolute;
  left: 72px;
  right: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.fmp-ui-nav-bar__title {
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 16px;
  font-weight: 600;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
</style>
