<template fmp-mode="native">
  <view class="fmp-ui-result" :class="'fmp-ui-result--' + props.size">
    <view class="fmp-ui-result__icon-wrap">
      <slot name="icon">
        <view class="fmp-ui-result__badge" :class="[
          'fmp-ui-result__badge--' + tone,
          { 'fmp-ui-result__badge--code': isHttpCode }
        ]">
          <text class="fmp-ui-result__glyph">{{ glyphText }}</text>
        </view>
      </slot>
    </view>
    <text v-if="props.title" class="fmp-ui-result__title">{{ props.title }}</text>
    <text v-if="props.description" class="fmp-ui-result__desc">{{ props.description }}</text>
    <view class="fmp-ui-result__body">
      <slot />
    </view>
    <view class="fmp-ui-result__footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ResultProps } from './types'

defineOptions({ name: 'NResult' })

const props = withDefaults(defineProps<ResultProps>(), {
  status: 'info',
  title: '',
  description: '',
  size: 'medium'
})

const isHttpCode = computed(() =>
  props.status === '404' || props.status === '403' || props.status === '500'
)

const tone = computed(() => {
  if (props.status === 'success') return 'success'
  if (props.status === 'warning' || props.status === '403') return 'warning'
  if (props.status === 'error' || props.status === '500') return 'error'
  return 'info'
})

const glyphText = computed(() => {
  if (props.status === 'success') return '✓'
  if (props.status === 'warning') return '!'
  if (props.status === 'error') return '×'
  if (props.status === 'info') return 'i'
  return props.status
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: 24px 16px;
  text-align: center;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-result--small {
  padding: 16px 12px;
}
.fmp-ui-result--large {
  padding: 32px 20px;
}
.fmp-ui-result__icon-wrap {
  margin-bottom: 14px;
}
.fmp-ui-result__badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 999px;
  color: #fff;
}
.fmp-ui-result--small .fmp-ui-result__badge {
  width: 44px;
  height: 44px;
}
.fmp-ui-result--large .fmp-ui-result__badge {
  width: 68px;
  height: 68px;
}
.fmp-ui-result__badge--code {
  width: auto;
  min-width: 72px;
  padding: 0 18px;
}
.fmp-ui-result__badge--success {
  background: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-result__badge--info {
  background: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-result__badge--warning {
  background: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-result__badge--error {
  background: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-result__glyph {
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
}
.fmp-ui-result--small .fmp-ui-result__glyph {
  font-size: 20px;
}
.fmp-ui-result__badge--code .fmp-ui-result__glyph {
  font-size: 20px;
  letter-spacing: 1px;
}
.fmp-ui-result__title {
  font-size: 17px;
  font-weight: 600;
  color: rgb(31, 34, 37);
  margin-bottom: 6px;
}
.fmp-ui-result--small .fmp-ui-result__title {
  font-size: 15px;
}
.fmp-ui-result--large .fmp-ui-result__title {
  font-size: 20px;
}
.fmp-ui-result__desc {
  font-size: 13px;
  line-height: 1.6;
  color: rgb(118, 124, 130);
}
.fmp-ui-result__body {
  margin-top: 8px;
}
.fmp-ui-result__footer {
  margin-top: 16px;
}
</style>
