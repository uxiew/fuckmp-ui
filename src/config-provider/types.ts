import type { Ref } from 'vue'

export type ConfigTheme = 'light' | 'dark'
export type ConfigSize = 'small' | 'medium' | 'large'

export interface BuiltInGlobalTheme {
  name: ConfigTheme
}

export interface GlobalThemeCommonOverrides {
  primaryColor?: string
  infoColor?: string
  successColor?: string
  warningColor?: string
  errorColor?: string
  borderRadius?: string
  bodyColor?: string
  cardColor?: string
  modalColor?: string
  popoverColor?: string
  textColorBase?: string
  borderColor?: string
}

export interface GlobalThemeOverrides {
  common?: GlobalThemeCommonOverrides
}

export interface ConfigProviderProps {
  theme?: ConfigTheme | BuiltInGlobalTheme | null
  themeOverrides?: GlobalThemeOverrides
  size?: ConfigSize
  disabled?: boolean
  primaryColor?: string
  infoColor?: string
  successColor?: string
  warningColor?: string
  errorColor?: string
  borderRadius?: string
}

export interface ConfigProviderContext {
  theme: Ref<ConfigTheme>
  size: Ref<ConfigSize>
  disabled: Ref<boolean>
}
