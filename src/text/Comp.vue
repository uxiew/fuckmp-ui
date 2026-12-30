<template fmp-mode="native">
  <text
    class="fmp-ui-text"
    :class="textClasses"
    :user-select="props.selectable"
  >{{ props.text }}<slot /></text>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TextProps } from './types'

defineOptions({ name: 'NText' })

const props = withDefaults(defineProps<TextProps>(), {
  text: '',
  type: 'default',
  depth: 1,
  strong: false,
  italic: false,
  underline: false,
  strikethrough: false,
  code: false,
  selectable: false
})

const textClasses = computed(() => {
  const d = props.depth === 2 ? 2 : props.depth === 3 ? 3 : 1
  return [
    'fmp-ui-text--' + (props.type || 'default'),
    'fmp-ui-text--depth-' + d,
    {
      'fmp-ui-text--strong': props.strong,
      'fmp-ui-text--italic': props.italic,
      'fmp-ui-text--underline': props.underline,
      'fmp-ui-text--strike': props.strikethrough,
      'fmp-ui-text--code': props.code
    }
  ]
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-text {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 14px;
  line-height: 1.55;
  transition: color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-text--default.fmp-ui-text--depth-2 {
  color: rgb(82, 88, 96);
}
.fmp-ui-text--default.fmp-ui-text--depth-3 {
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
}
.fmp-ui-text--primary {
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-text--info {
  color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-text--success {
  color: var(--fmp-ui-success-color, #18a058);
}
.fmp-ui-text--warning {
  color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-text--error {
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-text--strong {
  font-weight: 600;
}
.fmp-ui-text--italic {
  font-style: italic;
}
.fmp-ui-text--underline {
  text-decoration: underline;
}
.fmp-ui-text--strike {
  text-decoration: line-through;
}
.fmp-ui-text--code {
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--fmp-ui-surface-embedded, rgb(244, 244, 248));
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
}
</style>
