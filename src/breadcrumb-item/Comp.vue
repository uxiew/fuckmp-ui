<template fmp-mode="native" fmp-host-style="display: flex; align-items: center;">
  <view class="fmp-ui-breadcrumb-item">
    <view
      class="fmp-ui-breadcrumb-item__link"
      :class="{
        'fmp-ui-breadcrumb-item__link--clickable': isInteractive,
        'fmp-ui-breadcrumb-item__link--last': props.last,
        'fmp-ui-breadcrumb-item__link--disabled': props.disabled
      }"
      :hover-class="isInteractive ? 'fmp-ui-breadcrumb-item__link--pressed' : 'none'"
      :hover-stay-time="120"
      @tap="onItemTap"
    >
      <text v-if="props.label" class="fmp-ui-breadcrumb-item__text">{{ props.label }}</text>
      <slot />
    </view>
    <view v-if="!props.last" class="fmp-ui-breadcrumb-item__sep">
      <text class="fmp-ui-breadcrumb-item__sep-text">{{ resolvedSeparator }}</text>
      <slot name="separator" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { BreadcrumbContext } from '../breadcrumb/types'
import type { BreadcrumbItemProps } from './types'

defineOptions({ name: 'NBreadcrumbItem' })

const props = withDefaults(defineProps<BreadcrumbItemProps>(), {
  label: '',
  separator: '',
  href: '',
  clickable: false,
  disabled: false,
  last: false
})

const emit = defineEmits<{ click: [] }>()

const parent = inject<BreadcrumbContext | null>('fmp-ui-breadcrumb', null)

const resolvedSeparator = computed(() => {
  if (props.separator) return props.separator
  return parent ? parent.separator.value : '/'
})

const isInteractive = computed(() => !props.disabled && (Boolean(props.clickable) || Boolean(props.href)))

function onItemTap() {
  if (props.disabled) return
  if (!props.clickable && !props.href) return
  emit('click')
  if (props.href) {
    const g = globalThis as { wx?: { navigateTo?: (opts: { url: string }) => void } }
    g.wx?.navigateTo?.({ url: props.href })
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
  align-items: center;
}
.fmp-ui-breadcrumb-item {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.fmp-ui-breadcrumb-item__link {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 3px 6px;
  border-radius: 4px;
  color: var(--fmp-ui-text-muted, rgb(118, 124, 130));
  font-size: 13px;
  line-height: 1.4;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-breadcrumb-item__link--last {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-weight: 600;
}
.fmp-ui-breadcrumb-item__link--pressed {
  background: rgba(24, 160, 88, 0.1);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-breadcrumb-item__link--disabled {
  opacity: 0.45;
}
.fmp-ui-breadcrumb-item__text {
  font-size: 13px;
}
.fmp-ui-breadcrumb-item__sep {
  display: flex;
  align-items: center;
  margin: 0 4px;
  color: rgb(194, 198, 206);
  font-size: 12px;
}
</style>
