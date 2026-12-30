import type { RadioValue } from '../radio/types'

export type RadioButtonSize = 'small' | 'medium' | 'large'

export interface RadioButtonProps {
  value?: RadioValue
  label?: string
  size?: RadioButtonSize
  disabled?: boolean
}
