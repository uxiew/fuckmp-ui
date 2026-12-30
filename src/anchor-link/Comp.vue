<template fmp-mode="native">
  <view
    class="fmp-ui-anchor-link"
    :class="{
      'fmp-ui-anchor-link--active': isActive,
      'fmp-ui-anchor-link--bg': hasBg && isActive,
      'fmp-ui-anchor-link--disabled': props.disabled
    }"
    :style="indentStyle"
    :hover-class="props.disabled ? 'none' : 'fmp-ui-anchor-link--pressed'"
    @tap="onTap"
  >
    <view v-if="isActive" class="fmp-ui-anchor-link__bar" />
    <text class="fmp-ui-anchor-link__title">{{ props.title }}</text>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { AnchorContext } from '../anchor/types'
import type { AnchorLinkProps } from './types'

defineOptions({ name: 'NAnchorLink' })

const props = withDefaults(defineProps<AnchorLinkProps>(), {
  title: '',
  href: '',
  indent: 0,
  active: false,
  disabled: false
})

const emit = defineEmits<{ click: [href: string] }>()

const anchor = inject<AnchorContext | null>('fmp-ui-anchor', null)

const isActive = computed(() =>
  anchor ? anchor.value.value === props.href : !!props.active
)

const hasBg = computed(() =>
  anchor ? anchor.showBackground.value : true
)

const indentStyle = computed(() => {
  const lv = Math.max(0, Math.floor(props.indent || 0))
  const pad = 12 + lv * 14
  return `padding-left: ${pad}px;`
})

function onTap() {
  if (props.disabled) return
  if (anchor && props.href) {
    anchor.select(props.href)
  }
  emit('click', props.href || '')
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-anchor-link {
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
.fmp-ui-anchor-link--pressed {
  background: rgb(245, 245, 248);
}
.fmp-ui-anchor-link--active {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-anchor-link--bg {
  background: rgba(24, 160, 88, 0.1);
}
.fmp-ui-anchor-link--disabled {
  opacity: 0.45;
}
.fmp-ui-anchor-link__bar {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: -2px;
  width: 3px;
  border-radius: 2px;
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-anchor-link__title {
  line-height: 1.35;
}
</style>
