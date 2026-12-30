<template fmp-mode="native">
  <view
    class="fmp-ui-ellipsis"
    :class="{ 'fmp-ui-ellipsis--clickable': props.expandTrigger === 'click' }"
    @tap="handleTap"
  >
    <text
      v-if="props.text"
      class="fmp-ui-ellipsis__text"
      :class="[
        expanded ? 'fmp-ui-ellipsis__text--expanded' : (clampedLines === 1 ? 'fmp-ui-ellipsis__text--single' : 'fmp-ui-ellipsis__text--multi')
      ]"
      :max-lines="expanded ? 999 : clampedLines"
      :style="clampStyle"
    >{{ props.text }}</text>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EllipsisProps } from './types'

defineOptions({ name: 'NEllipsis' })

const props = withDefaults(defineProps<EllipsisProps>(), {
  text: '',
  lineClamp: 1,
  expandTrigger: ''
})

const expanded = defineModel<boolean>('expanded', { default: false })
const emit = defineEmits<{
  click: []
  expandChange: [isExpanded: boolean]
}>()

const clampedLines = computed(() => Math.max(1, Math.floor(Number(props.lineClamp) || 1)))

const clampStyle = computed(() => {
  if (expanded.value || clampedLines.value <= 1) return ''
  return `-webkit-line-clamp: ${clampedLines.value};`
})

function handleTap() {
  emit('click')
  if (props.expandTrigger === 'click') {
    const next = !expanded.value
    expanded.value = next
    emit('expandChange', next)
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-ellipsis {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
}
.fmp-ui-ellipsis__text {
  display: block;
  width: 100%;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  line-height: 1.55;
}
.fmp-ui-ellipsis__text--single {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fmp-ui-ellipsis__text--multi {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-box-orient: vertical;
  word-break: break-all;
}
.fmp-ui-ellipsis__text--expanded {
  white-space: normal;
  word-break: break-all;
}
</style>
