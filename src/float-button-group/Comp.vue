<template fmp-mode="native">
  <view
    class="fmp-ui-float-group"
    :class="[
      'fmp-ui-float-group--' + (props.shape || 'circle'),
      'fmp-ui-float-group--' + (props.position || 'relative')
    ]"
    :style="groupStyle"
  >
    <view
      class="fmp-ui-float-group__list"
      :class="{
        'fmp-ui-float-group__list--collapsible': props.expandable,
        'fmp-ui-float-group__list--open': !props.expandable || expanded
      }"
    >
      <slot />
    </view>

    <view
      v-if="props.expandable"
      class="fmp-ui-float-group__trigger"
      :class="{ 'fmp-ui-float-group__trigger--open': expanded }"
      hover-class="fmp-ui-float-group__trigger--pressed"
      :hover-stay-time="120"
      @tap="toggleExpand"
    >
      <text class="fmp-ui-float-group__trigger-icon">{{ props.triggerIcon }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FloatButtonGroupProps } from './types'

defineOptions({ name: 'NFloatButtonGroup' })

const props = withDefaults(defineProps<FloatButtonGroupProps>(), {
  position: 'relative',
  right: 24,
  bottom: 32,
  shape: 'circle',
  expandable: false,
  triggerIcon: '＋'
})

const expanded = defineModel<boolean>('expanded', { default: false })
const emit = defineEmits<{
  expandChange: [open: boolean]
}>()

const groupStyle = computed(() => {
  if (props.position !== 'fixed') return ''
  const r = Math.floor(Number(props.right) || 0)
  const b = Math.floor(Number(props.bottom) || 0)
  return `right: ${r}px; bottom: ${b}px;`
})

function toggleExpand() {
  const next = !expanded.value
  expanded.value = next
  emit('expandChange', next)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
}
.fmp-ui-float-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.fmp-ui-float-group--fixed {
  position: fixed;
  z-index: 910;
}
.fmp-ui-float-group__list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.fmp-ui-float-group__list--collapsible {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transform: translate3d(0, 10px, 0) scale(0.9);
  transition:
    max-height 0.24s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.24s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-float-group__list--open {
  max-height: 320px;
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}
.fmp-ui-float-group__trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: var(--fmp-ui-primary-color, #18a058);
  box-shadow: 0 3px 12px rgba(24, 160, 88, 0.28);
  color: #ffffff;
  transition: transform 0.24s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-float-group--square .fmp-ui-float-group__trigger {
  border-radius: 10px;
}
.fmp-ui-float-group__trigger--open {
  transform: rotate(45deg);
}
.fmp-ui-float-group__trigger--pressed {
  opacity: 0.88;
}
.fmp-ui-float-group__trigger-icon {
  font-size: 22px;
  font-weight: 600;
  line-height: 1;
}
</style>
