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

const resolvedTheme = computed<ConfigTheme>(() => {
  const raw = props.theme
  if (!raw) return 'light'
  if (typeof raw === 'string') return raw === 'dark' ? 'dark' : 'light'
  return raw.name === 'dark' ? 'dark' : 'light'
})

const themeVarsStyle = computed(() => {
  const isDark = resolvedTheme.value === 'dark'
  const common = props.themeOverrides?.common
  const primary = props.primaryColor || common?.primaryColor || (isDark ? '#63e2b7' : '#18a058')
  const info = props.infoColor || common?.infoColor || (isDark ? '#70c0e8' : '#2080f0')
  const success = props.successColor || common?.successColor || (isDark ? '#63e2b7' : '#18a058')
  const warning = props.warningColor || common?.warningColor || (isDark ? '#f2c97d' : '#f0a020')
  const error = props.errorColor || common?.errorColor || (isDark ? '#e88080' : '#d03050')
  const surface = common?.cardColor || (isDark ? '#18181c' : '#ffffff')
  const embedded = common?.bodyColor || (isDark ? '#26262a' : '#fafafc')
  const modalSurface = common?.modalColor || (isDark ? '#2c2c32' : '#ffffff')
  const popoverSurface = common?.popoverColor || (isDark ? '#48484e' : '#ffffff')
  const textColor = common?.textColorBase || (isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgb(31, 34, 37)')
  const borderColor = common?.borderColor || (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgb(224, 224, 230)')
  const radius = props.borderRadius || common?.borderRadius || ''

  const parts: string[] = [
    `--fmp-ui-primary-color: ${primary}`,
    `--fmp-ui-info-color: ${info}`,
    `--fmp-ui-success-color: ${success}`,
    `--fmp-ui-warning-color: ${warning}`,
    `--fmp-ui-error-color: ${error}`,
    `--fmp-ui-surface: ${surface}`,
    `--fmp-ui-surface-embedded: ${embedded}`,
    `--fmp-ui-modal-surface: ${modalSurface}`,
    `--fmp-ui-popover-surface: ${popoverSurface}`,
    `--fmp-ui-text-color: ${textColor}`,
    `--fmp-ui-text-muted: ${isDark ? 'rgba(255, 255, 255, 0.52)' : 'rgb(118, 124, 130)'}`,
    `--fmp-ui-border-color: ${borderColor}`
  ]
  if (radius) {
    parts.push(`--fmp-ui-radius: ${radius}`)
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
  background: var(--fmp-ui-surface-embedded, #101014);
  border-radius: var(--fmp-ui-radius, 8px);
}
</style>
