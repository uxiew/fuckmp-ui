<template fmp-mode="native">
  <view class="fmp-ui-list-item" :class="{
    'fmp-ui-list-item--divider': hasDivider,
    'fmp-ui-list-item--disabled': props.disabled
  }"
    :hover-class="isInteractive ? 'fmp-ui-list-item--pressed' : 'none'"
    @tap="onItemTap">
    <view class="fmp-ui-list-item__prefix">
      <slot name="prefix" />
    </view>
    <view class="fmp-ui-list-item__main">
      <text v-if="props.title" class="fmp-ui-list-item__title">{{ props.title }}</text>
      <text v-if="props.description" class="fmp-ui-list-item__desc">{{ props.description }}</text>
      <slot />
    </view>
    <view class="fmp-ui-list-item__suffix">
      <slot name="suffix" />
      <view v-if="props.showArrow" class="fmp-ui-list-item__arrow" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { ListContext } from '../list/types'
import type { ListItemProps } from './types'

defineOptions({ name: 'NListItem' })

const props = withDefaults(defineProps<ListItemProps>(), {
  title: '',
  description: '',
  clickable: false,
  showArrow: false,
  disabled: false
})

const emit = defineEmits<{ click: [event: unknown] }>()
const list = inject<ListContext | null>('fmp-ui-list', null)

const hasDivider = computed(() => (list ? list.showDivider.value : true))
const isInteractive = computed(() =>
  !props.disabled && (props.clickable || props.showArrow || (list ? list.clickable.value || list.hoverable.value : false))
)

function onItemTap(event: unknown) {
  if (props.disabled) return
  emit('click', event)
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-list-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 10px;
  box-sizing: border-box;
  width: 100%;
  padding: 12px 14px;
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-list-item--divider {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-list-item--pressed {
  background: rgba(46, 51, 56, 0.05);
}
.fmp-ui-list-item--disabled {
  opacity: 0.48;
}
.fmp-ui-list-item__prefix:empty {
  display: none;
}
.fmp-ui-list-item__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  row-gap: 3px;
}
.fmp-ui-list-item__title {
  font-size: 14px;
  font-weight: 500;
  color: rgb(31, 34, 37);
}
.fmp-ui-list-item__desc {
  font-size: 12px;
  line-height: 1.5;
  color: rgb(118, 124, 130);
}
.fmp-ui-list-item__suffix {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 6px;
  flex-shrink: 0;
}
.fmp-ui-list-item__arrow {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border-top: 1.5px solid rgb(158, 164, 170);
  border-right: 1.5px solid rgb(158, 164, 170);
  transform: rotate(45deg);
}
</style>
