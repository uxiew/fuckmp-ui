import type { Ref } from 'vue'

export type ConfigTheme = 'light' | 'dark'
export type ConfigSize = 'small' | 'medium' | 'large'

export interface ConfigProviderProps {
  theme?: ConfigTheme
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
