<template fmp-mode="native">
  <view class="fmp-ui-watermark">
    <view v-if="props.content" class="fmp-ui-watermark__layer" :style="layerStyle">
      <view
        v-for="r in rowIndexes"
        :key="r"
        class="fmp-ui-watermark__row"
        :style="rowStyle"
      >
        <text
          v-for="c in colIndexes"
          :key="c"
          class="fmp-ui-watermark__stamp"
          :style="stampStyle"
          :user-select="props.selectable"
        >{{ props.content }}</text>
      </view>
    </view>
    <view class="fmp-ui-watermark__content">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { WatermarkProps } from './types'

defineOptions({ name: 'NWatermark' })

const props = withDefaults(defineProps<WatermarkProps>(), {
  content: '',
  fontSize: 14,
  fontColor: 'rgba(128, 128, 128, 0.16)',
  rotate: -22,
  rows: 4,
  cols: 3,
  xGap: 24,
  yGap: 36,
  selectable: false
})

const rowIndexes = computed(() => {
  const count = Math.min(20, Math.max(1, Math.floor(Number(props.rows) || 4)))
  const list: number[] = []
  for (let i = 0; i < count; i++) list.push(i)
  return list
})

const colIndexes = computed(() => {
  const count = Math.min(12, Math.max(1, Math.floor(Number(props.cols) || 3)))
  const list: number[] = []
  for (let i = 0; i < count; i++) list.push(i)
  return list
})

const layerStyle = computed(() => `row-gap: ${Math.max(0, Number(props.yGap) || 0)}px;`)
const rowStyle = computed(() => `column-gap: ${Math.max(0, Number(props.xGap) || 0)}px;`)
const stampStyle = computed(
  () =>
    `font-size: ${Math.max(10, Number(props.fontSize) || 14)}px; color: ${props.fontColor || 'rgba(128, 128, 128, 0.16)'}; transform: rotate(${Number(props.rotate) || 0}deg);`
)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-watermark {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  overflow: hidden;
}
.fmp-ui-watermark__layer {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  overflow: hidden;
}
.fmp-ui-watermark__row {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
}
.fmp-ui-watermark__stamp {
  flex-shrink: 0;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
}
.fmp-ui-watermark__content {
  position: relative;
  z-index: 1;
  width: 100%;
}
</style>
