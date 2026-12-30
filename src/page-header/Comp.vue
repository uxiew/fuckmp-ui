<template fmp-mode="native">
  <view class="fmp-ui-page-header" :class="{ 'fmp-ui-page-header--bordered': props.bordered }">
    <view class="fmp-ui-page-header__breadcrumb">
      <slot name="header" />
    </view>
    <view class="fmp-ui-page-header__bar">
      <view class="fmp-ui-page-header__left">
        <view
          v-if="props.showBack"
          class="fmp-ui-page-header__back"
          hover-class="fmp-ui-page-header__back--pressed"
          @tap="onBack"
        >
          <text class="fmp-ui-page-header__back-arrow">←</text>
          <text v-if="props.backText" class="fmp-ui-page-header__back-text">{{ props.backText }}</text>
        </view>
        <view v-if="props.showBack && (props.title || props.subtitle)" class="fmp-ui-page-header__divider" />
        <slot name="avatar" />
        <view class="fmp-ui-page-header__titles">
          <text v-if="props.title" class="fmp-ui-page-header__title">{{ props.title }}</text>
          <text v-if="props.subtitle" class="fmp-ui-page-header__subtitle">{{ props.subtitle }}</text>
        </view>
      </view>
      <view class="fmp-ui-page-header__extra">
        <text v-if="props.extra" class="fmp-ui-page-header__extra-text">{{ props.extra }}</text>
        <slot name="extra" />
      </view>
    </view>
    <view class="fmp-ui-page-header__content">
      <slot />
    </view>
    <view class="fmp-ui-page-header__footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script setup lang="ts">
import type { PageHeaderProps } from './types'

defineOptions({ name: 'NPageHeader' })

const props = withDefaults(defineProps<PageHeaderProps>(), {
  title: '',
  subtitle: '',
  backText: '',
  showBack: true,
  extra: '',
  bordered: false
})

const emit = defineEmits<{ back: [] }>()

function onBack() {
  emit('back')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-page-header {
  box-sizing: border-box;
  width: 100%;
  padding: 12px 16px;
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-page-header--bordered {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-page-header__bar {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  column-gap: 10px;
}
.fmp-ui-page-header__left {
  display: flex;
  flex: 1;
  flex-direction: row;
  align-items: center;
  min-width: 0;
  column-gap: 10px;
}
.fmp-ui-page-header__back {
  display: inline-flex;
  flex-direction: row;
  flex-shrink: 0;
  align-items: center;
  column-gap: 4px;
  padding: 4px 6px;
  border-radius: 4px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  transition: background-color 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-page-header__back--pressed {
  background: rgba(46, 51, 56, 0.08);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-page-header__back-arrow {
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
}
.fmp-ui-page-header__back-text {
  font-size: 13px;
}
.fmp-ui-page-header__divider {
  flex-shrink: 0;
  width: 1px;
  height: 14px;
  background: var(--fmp-ui-border-color, rgb(224, 224, 230));
}
.fmp-ui-page-header__titles {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: baseline;
  min-width: 0;
  column-gap: 8px;
}
.fmp-ui-page-header__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
}
.fmp-ui-page-header__subtitle {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
.fmp-ui-page-header__extra {
  display: flex;
  flex-direction: row;
  flex-shrink: 0;
  align-items: center;
}
.fmp-ui-page-header__extra-text {
  color: rgb(118, 124, 130);
  font-size: 12px;
}
</style>
