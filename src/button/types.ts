export type ButtonType = 'default' | 'tertiary' | 'primary' | 'info' | 'success' | 'warning' | 'error'
export type ButtonSize = 'tiny' | 'small' | 'medium' | 'large'
export type ButtonIconPlacement = 'left' | 'right'

export interface ButtonProps {
  type?: ButtonType
  size?: ButtonSize
  round?: boolean
  circle?: boolean
  dashed?: boolean
  ghost?: boolean
  text?: boolean
  secondary?: boolean
  quaternary?: boolean
  strong?: boolean
  bordered?: boolean
  color?: string
  textColor?: string
  iconPlacement?: ButtonIconPlacement
  block?: boolean
  disabled?: boolean
  loading?: boolean
}
