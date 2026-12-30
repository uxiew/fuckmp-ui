<template fmp-mode="native">
  <view class="fmp-ui-thing">
    <view class="fmp-ui-thing__top">
      <view class="fmp-ui-thing__avatar">
        <slot name="avatar" />
      </view>
      <view class="fmp-ui-thing__head-main">
        <view class="fmp-ui-thing__header">
          <view class="fmp-ui-thing__title-wrap">
            <text v-if="props.title" class="fmp-ui-thing__title">{{ props.title }}</text>
            <slot name="header" />
          </view>
          <view class="fmp-ui-thing__extra">
            <text v-if="props.titleExtra" class="fmp-ui-thing__title-extra">{{ props.titleExtra }}</text>
            <slot name="header-extra" />
          </view>
        </view>
        <view class="fmp-ui-thing__desc-wrap">
          <text v-if="props.description" class="fmp-ui-thing__desc">{{ props.description }}</text>
          <slot name="description" />
        </view>

        <view v-if="props.contentIndented" class="fmp-ui-thing__indented">
          <view class="fmp-ui-thing__content">
            <text v-if="props.content" class="fmp-ui-thing__content-text">{{ props.content }}</text>
            <slot />
          </view>
          <view class="fmp-ui-thing__footer">
            <text v-if="props.footer" class="fmp-ui-thing__footer-text">{{ props.footer }}</text>
            <slot name="footer" />
          </view>
          <view class="fmp-ui-thing__action">
            <slot name="action" />
          </view>
        </view>
      </view>
    </view>

    <view v-if="!props.contentIndented" class="fmp-ui-thing__flat">
      <view class="fmp-ui-thing__content">
        <text v-if="props.content" class="fmp-ui-thing__content-text">{{ props.content }}</text>
        <slot />
      </view>
      <view class="fmp-ui-thing__footer">
        <text v-if="props.footer" class="fmp-ui-thing__footer-text">{{ props.footer }}</text>
        <slot name="footer" />
      </view>
      <view class="fmp-ui-thing__action">
        <slot name="action" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { ThingProps } from './types'

defineOptions({ name: 'NThing' })

const props = withDefaults(defineProps<ThingProps>(), {
  title: '',
  titleExtra: '',
  description: '',
  content: '',
  footer: '',
  contentIndented: false
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-thing {
  box-sizing: border-box;
  width: 100%;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-thing__top {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  column-gap: 12px;
}
.fmp-ui-thing__avatar {
  flex-shrink: 0;
}
.fmp-ui-thing__head-main {
  flex: 1;
  min-width: 0;
}
.fmp-ui-thing__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  column-gap: 8px;
}
.fmp-ui-thing__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
}
.fmp-ui-thing__title-extra {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
.fmp-ui-thing__desc {
  display: block;
  margin-top: 2px;
  color: rgb(118, 124, 130);
  font-size: 12px;
  line-height: 1.45;
}
.fmp-ui-thing__content {
  margin-top: 8px;
}
.fmp-ui-thing__content-text {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1.6;
}
.fmp-ui-thing__footer {
  margin-top: 8px;
}
.fmp-ui-thing__footer-text {
  color: rgb(142, 148, 156);
  font-size: 12px;
}
.fmp-ui-thing__action {
  margin-top: 8px;
}
</style>
