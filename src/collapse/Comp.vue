<template fmp-mode="native">
  <view class="fmp-ui-collapse" :class="{ 'fmp-ui-collapse--bordered': props.bordered }">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { CollapseArrowPlacement, CollapseItemHeaderClickInfo, CollapseName, CollapseProps } from './types'

defineOptions({ name: 'NCollapse' })

const props = withDefaults(defineProps<CollapseProps>(), {
  accordion: false,
  disabled: false,
  bordered: true,
  arrowPlacement: 'left'
})

const expandedNames = defineModel<CollapseName[]>('expandedNames', { default: () => [] })
const emit = defineEmits<{ itemHeaderClick: [info: CollapseItemHeaderClickInfo] }>()

const mergedDisabled = computed(() => props.disabled === true)
const mergedArrowPlacement = computed<CollapseArrowPlacement>(() =>
  props.arrowPlacement === 'right' ? 'right' : 'left'
)

function toggleItem(name: CollapseName) {
  if (mergedDisabled.value) return
  const alreadyOpen = expandedNames.value.includes(name)
  const nextExpanded = !alreadyOpen
  if (props.accordion) {
    expandedNames.value = nextExpanded ? [name] : []
  } else if (alreadyOpen) {
    expandedNames.value = expandedNames.value.filter(entry => entry !== name)
  } else {
    const next = expandedNames.value.slice()
    next.push(name)
    expandedNames.value = next
  }
  emit('itemHeaderClick', { name, expanded: nextExpanded })
}

provide('fmp-ui-collapse', {
  expandedNames,
  disabled: mergedDisabled,
  arrowPlacement: mergedArrowPlacement,
  toggleItem
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-collapse {
  box-sizing: border-box;
  width: 100%;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-collapse--bordered {
  border-top: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
</style>
