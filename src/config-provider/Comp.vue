<template fmp-mode="native">
  <view
    class="fmp-ui-config-provider"
    :class="'fmp-ui-config-provider--' + resolvedTheme"
    :style="themeVarsStyle"
  >
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, provide, toRef } from 'vue'
import type { ConfigProviderContext, ConfigProviderProps, ConfigTheme } from './types'

defineOptions({ name: 'NConfigProvider' })

const props = withDefaults(defineProps<ConfigProviderProps>(), {
  theme: 'light',
  size: 'medium',
  disabled: false,
  primaryColor: '',
  infoColor: '',
  successColor: '',
  warningColor: '',
  errorColor: '',
  borderRadius: ''
})

const resolvedTheme = computed<ConfigTheme>(() => (props.theme === 'dark' ? 'dark' : 'light'))

const themeVarsStyle = computed(() => {
  const isDark = resolvedTheme.value === 'dark'
  const parts: string[] = [
    `--fmp-ui-primary-color: ${props.primaryColor || (isDark ? '#63e2b7' : '#18a058')}`,
    `--fmp-ui-info-color: ${props.infoColor || (isDark ? '#70c0e8' : '#2080f0')}`,
    `--fmp-ui-success-color: ${props.successColor || (isDark ? '#63e2b7' : '#18a058')}`,
    `--fmp-ui-warning-color: ${props.warningColor || (isDark ? '#f2c97d' : '#f0a020')}`,
    `--fmp-ui-error-color: ${props.errorColor || (isDark ? '#e88080' : '#d03050')}`,
    `--fmp-ui-surface: ${isDark ? '#18181c' : '#ffffff'}`,
    `--fmp-ui-surface-embedded: ${isDark ? '#26262a' : '#fafafc'}`,
    `--fmp-ui-text-color: ${isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgb(31, 34, 37)'}`,
    `--fmp-ui-text-muted: ${isDark ? 'rgba(255, 255, 255, 0.52)' : 'rgb(118, 124, 130)'}`,
    `--fmp-ui-border-color: ${isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgb(224, 224, 230)'}`
  ]
  if (props.borderRadius) {
    parts.push(`--fmp-ui-radius: ${props.borderRadius}`)
  }
  return parts.join('; ') + ';'
})

provide<ConfigProviderContext>('fmp-ui-config', {
  theme: resolvedTheme,
  size: toRef(props, 'size', 'medium'),
  disabled: toRef(props, 'disabled', false)
})
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-config-provider {
  display: block;
  box-sizing: border-box;
  width: 100%;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  transition:
    background-color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    color 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-config-provider--dark {
  background: #101014;
  border-radius: var(--fmp-ui-radius, 8px);
}
</style>
