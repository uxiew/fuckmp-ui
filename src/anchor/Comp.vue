<template fmp-mode="native">
  <view
    class="fmp-ui-anchor"
    :class="[
      'fmp-ui-anchor--' + (props.type || 'rail'),
      {
        'fmp-ui-anchor--with-rail': props.showRail && props.type !== 'block',
        'fmp-ui-anchor--affix': props.affix
      }
    ]"
    :style="rootStyle"
  >
    <view
      v-for="item in props.items"
      :key="item.href"
      class="fmp-ui-anchor__item"
      :class="{
        'fmp-ui-anchor__item--active': value === item.href,
        'fmp-ui-anchor__item--bg': props.showBackground && value === item.href,
        'fmp-ui-anchor__item--disabled': item.disabled
      }"
      :style="item.indent ? 'padding-left: ' + (12 + item.indent * 14) + 'px;' : ''"
      :hover-class="item.disabled ? 'none' : 'fmp-ui-anchor__item--pressed'"
      @tap="onItemTap(item)"
    >
      <view v-if="props.showRail && value === item.href" class="fmp-ui-anchor__bar" />
      <text class="fmp-ui-anchor__label">{{ item.title }}</text>
    </view>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { AnchorItem, AnchorProps } from './types'

defineOptions({ name: 'NAnchor' })

const props = withDefaults(defineProps<AnchorProps>(), {
  items: () => [],
  type: 'rail',
  showRail: true,
  showBackground: true,
  affix: false,
  top: 12
})

const value = defineModel<string>('value', { default: '' })
const emit = defineEmits<{ change: [href: string] }>()

const mergedShowBackground = computed(() => props.showBackground !== false)

const rootStyle = computed(() => {
  if (!props.affix) return ''
  const t = Math.max(0, Math.floor(props.top || 12))
  return `top: ${t}px;`
})

function select(href: string) {
  if (!href || value.value === href) return
  value.value = href
  emit('change', href)
}

function onItemTap(item: AnchorItem) {
  if (item.disabled) return
  select(item.href)
}

provide('fmp-ui-anchor', {
  value,
  showBackground: mergedShowBackground,
  select
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-anchor {
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 2px;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-anchor--with-rail {
  border-left: 2px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-anchor--affix {
  position: sticky;
  z-index: 880;
}
.fmp-ui-anchor__item {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  min-height: 30px;
  padding: 4px 12px;
  border-radius: 0 4px 4px 0;
  color: rgb(82, 88, 96);
  font-size: 13px;
  transition:
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-anchor--block .fmp-ui-anchor__item {
  border-radius: 4px;
}
.fmp-ui-anchor__item--pressed {
  background: rgb(245, 245, 248);
}
.fmp-ui-anchor__item--active {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-anchor__item--bg {
  background: rgba(24, 160, 88, 0.1);
}
.fmp-ui-anchor__item--disabled {
  opacity: 0.45;
}
.fmp-ui-anchor__bar {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: -2px;
  width: 3px;
  border-radius: 2px;
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-anchor__label {
  line-height: 1.35;
}
</style>
