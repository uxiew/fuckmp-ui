<template fmp-mode="native">
  <scroll-view
    scroll-y
    class="fmp-ui-infinite-scroll"
    :style="boxStyle"
    :lower-threshold="safeDistance"
    @scrolltolower="onReachBottom"
  >
    <slot />
    <view v-if="props.loading" class="fmp-ui-infinite-scroll__status">
      <view class="fmp-ui-infinite-scroll__spinner">
        <view class="fmp-ui-infinite-scroll__track" />
        <view class="fmp-ui-infinite-scroll__clip">
          <view class="fmp-ui-infinite-scroll__arc" />
        </view>
      </view>
      <text class="fmp-ui-infinite-scroll__text">{{ props.loadingText }}</text>
    </view>
    <view v-else-if="props.finished" class="fmp-ui-infinite-scroll__status">
      <text class="fmp-ui-infinite-scroll__text">{{ props.finishedText }}</text>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { InfiniteScrollProps } from './types'

defineOptions({ name: 'NInfiniteScroll' })

const props = withDefaults(defineProps<InfiniteScrollProps>(), {
  distance: 32,
  height: 220,
  loading: false,
  finished: false,
  loadingText: '正在加载更多...',
  finishedText: '已加载全部内容'
})

const emit = defineEmits<{ load: [] }>()

const safeDistance = computed(() => Math.max(0, Math.floor(props.distance ?? 32)))

const boxStyle = computed(() => {
  const h = Math.max(100, Math.floor(props.height || 220))
  return `height: ${h}px;`
})

function onReachBottom() {
  if (props.loading || props.finished) return
  emit('load')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-infinite-scroll {
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-infinite-scroll__status {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  column-gap: 8px;
  padding: 12px 0;
}
.fmp-ui-infinite-scroll__text {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
.fmp-ui-infinite-scroll__spinner {
  position: relative;
  width: 14px;
  height: 14px;
  animation: fmp-ui-inf-spin 0.8s linear infinite;
}
.fmp-ui-infinite-scroll__track {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border: 2px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
  opacity: 0.22;
}
.fmp-ui-infinite-scroll__clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 7px;
  height: 14px;
  overflow: hidden;
}
.fmp-ui-infinite-scroll__arc {
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border: 2px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
}
@keyframes fmp-ui-inf-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
