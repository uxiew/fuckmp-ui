<template fmp-mode="native">
  <view class="fmp-ui-collapse-item" :class="{
    'fmp-ui-collapse-item--expanded': isExpanded,
    'fmp-ui-collapse-item--disabled': isDisabled
  }">
    <view class="fmp-ui-collapse-item__header"
      :hover-class="isDisabled ? 'none' : 'fmp-ui-collapse-item__header--pressed'"
      @tap="onHeaderTap">
      <view class="fmp-ui-collapse-item__title-wrap">
        <view class="fmp-ui-collapse-item__arrow" :class="{ 'fmp-ui-collapse-item__arrow--expanded': isExpanded }" />
        <text v-if="props.title" class="fmp-ui-collapse-item__title">{{ props.title }}</text>
        <slot v-else name="header" />
      </view>
      <view class="fmp-ui-collapse-item__extra">
        <slot name="header-extra" />
      </view>
    </view>
    <view v-if="isExpanded" class="fmp-ui-collapse-item__body">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { CollapseContext } from '../collapse/types'
import type { CollapseItemProps } from './types'

defineOptions({ name: 'NCollapseItem' })

const props = withDefaults(defineProps<CollapseItemProps>(), {
  title: '',
  disabled: false
})

const collapse = inject<CollapseContext | null>('fmp-ui-collapse', null)
const standaloneExpanded = ref(false)

const isExpanded = computed(() =>
  collapse ? collapse.expandedNames.value.includes(props.name) : standaloneExpanded.value
)

const isDisabled = computed(() =>
  props.disabled || (collapse ? collapse.disabled.value : false)
)

function onHeaderTap() {
  if (isDisabled.value) return
  if (collapse) {
    collapse.toggleItem(props.name)
  } else {
    standaloneExpanded.value = !standaloneExpanded.value
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-collapse-item {
  box-sizing: border-box;
  width: 100%;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-collapse-item--disabled {
  opacity: 0.5;
}
.fmp-ui-collapse-item__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 12px 4px;
}
.fmp-ui-collapse-item__header--pressed {
  opacity: 0.72;
}
.fmp-ui-collapse-item__title-wrap {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 8px;
  flex: 1;
}
.fmp-ui-collapse-item__arrow {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border-top: 1.5px solid rgb(118, 124, 130);
  border-right: 1.5px solid rgb(118, 124, 130);
  transform: rotate(45deg);
}
.fmp-ui-collapse-item__arrow--expanded {
  transform: rotate(135deg);
}
.fmp-ui-collapse-item__title {
  font-size: 14px;
  font-weight: 500;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-collapse-item__extra {
  font-size: 13px;
  color: rgb(118, 124, 130);
}
.fmp-ui-collapse-item__body {
  padding: 0 4px 12px 19px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
</style>
