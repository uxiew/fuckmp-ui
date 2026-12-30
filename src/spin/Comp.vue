<template fmp-mode="native">
  <view class="fmp-ui-spin">
    <view class="fmp-ui-spin__content" :class="{ 'fmp-ui-spin__content--masked': props.show }"><slot /></view>
    <view v-if="props.show" class="fmp-ui-spin__body">
      <view class="fmp-ui-spin__icon" :class="'fmp-ui-spin__icon--' + props.size">
        <view class="fmp-ui-spin__track" />
        <view class="fmp-ui-spin__clip">
          <view class="fmp-ui-spin__arc" />
        </view>
      </view>
      <text v-if="props.description" class="fmp-ui-spin__description">{{ props.description }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { SpinProps } from './types'

defineOptions({ name: 'NSpin' })

const props = withDefaults(defineProps<SpinProps>(), { show: true, size: 'medium', description: '' })
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-spin { position: relative; }
.fmp-ui-spin__content {
  transition: opacity 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-spin__content--masked { opacity: 0.5; }
.fmp-ui-spin__body {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: fmp-ui-spin-fade 0.2s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
@keyframes fmp-ui-spin-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
/* 采用四边全等边框轨道 + 半圆裁剪圆弧，保证 WebView 与 Skyline 双引擎下均为平滑真圆环 */
.fmp-ui-spin__icon {
  position: relative;
  width: 28px;
  height: 28px;
  animation: fmp-ui-spin 0.8s linear infinite;
}
.fmp-ui-spin__track,
.fmp-ui-spin__arc {
  box-sizing: border-box;
  width: 28px;
  height: 28px;
  border: 3px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
}
.fmp-ui-spin__track {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0.2;
}
.fmp-ui-spin__clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 14px;
  height: 28px;
  overflow: hidden;
}
.fmp-ui-spin__icon--small { width: 20px; height: 20px; }
.fmp-ui-spin__icon--small .fmp-ui-spin__track,
.fmp-ui-spin__icon--small .fmp-ui-spin__arc {
  width: 20px;
  height: 20px;
  border-width: 2px;
}
.fmp-ui-spin__icon--small .fmp-ui-spin__clip { width: 10px; height: 20px; }
.fmp-ui-spin__icon--large { width: 36px; height: 36px; }
.fmp-ui-spin__icon--large .fmp-ui-spin__track,
.fmp-ui-spin__icon--large .fmp-ui-spin__arc {
  width: 36px;
  height: 36px;
  border-width: 3px;
}
.fmp-ui-spin__icon--large .fmp-ui-spin__clip { width: 18px; height: 36px; }
.fmp-ui-spin__description { margin-top: 8px; color: var(--fmp-ui-primary-color, #18a058); font-size: 14px; }
@keyframes fmp-ui-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
