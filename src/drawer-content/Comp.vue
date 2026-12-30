<template fmp-mode="native" fmp-host-style="display: flex; flex-direction: column; flex: 1; width: 100%; height: 100%; min-height: 0;">
  <view class="fmp-ui-drawer-content" :class="{ 'fmp-ui-drawer-content--bordered': props.bordered }">
    <view v-if="hasHeader" class="fmp-ui-drawer-content__header">
      <view class="fmp-ui-drawer-content__title-wrap">
        <text v-if="props.title" class="fmp-ui-drawer-content__title">{{ props.title }}</text>
        <slot v-else name="header" />
      </view>
      <button v-if="props.closable" class="fmp-ui-drawer-content__close"
        hover-class="fmp-ui-drawer-content__close--pressed" aria-label="关闭抽屉" @tap.stop="onClose">
        <text class="fmp-ui-drawer-content__close-icon">×</text>
      </button>
    </view>
    <scroll-view v-if="props.nativeScrollbar" scroll-y class="fmp-ui-drawer-content__body">
      <slot />
    </scroll-view>
    <view v-else class="fmp-ui-drawer-content__body fmp-ui-drawer-content__body--plain">
      <slot />
    </view>
    <view v-if="slots.footer" class="fmp-ui-drawer-content__footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, useSlots } from 'vue'
import type { DrawerContext } from '../drawer/types'
import type { DrawerContentProps } from './types'

defineOptions({ name: 'NDrawerContent' })

const props = withDefaults(defineProps<DrawerContentProps>(), {
  title: '',
  closable: false,
  bordered: true,
  nativeScrollbar: true
})

const emit = defineEmits<{ close: [] }>()
const slots = useSlots()
const drawer = inject<DrawerContext | null>('fmp-ui-drawer', null)

const hasHeader = computed(() => Boolean(props.title || props.closable || slots.header))

function onClose() {
  emit('close')
  if (drawer) drawer.closeDrawer()
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  height: 100%;
  min-height: 0;
}
.fmp-ui-drawer-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 0;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-drawer-content__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
}
.fmp-ui-drawer-content--bordered .fmp-ui-drawer-content__header {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-drawer-content__title-wrap {
  flex: 1;
  min-width: 0;
}
.fmp-ui-drawer-content__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-drawer-content__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border-radius: 3px;
  background: transparent;
  color: rgb(118, 124, 130);
  transition: background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-drawer-content__close::after { border: 0; }
.fmp-ui-drawer-content__close--pressed { background: rgba(46, 51, 56, 0.08); }
.fmp-ui-drawer-content__close-icon { font-size: 18px; line-height: 1; }
.fmp-ui-drawer-content__body {
  flex: 1;
  min-height: 0;
  box-sizing: border-box;
  padding: 16px;
  font-size: 14px;
  line-height: 1.6;
}
.fmp-ui-drawer-content__footer {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  column-gap: 8px;
  padding: 12px 16px 16px;
}
.fmp-ui-drawer-content--bordered .fmp-ui-drawer-content__footer {
  border-top: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
</style>
