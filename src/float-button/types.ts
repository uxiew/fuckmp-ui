export type FloatButtonShape = 'circle' | 'square'
export type FloatButtonType = 'default' | 'primary'
export type FloatButtonPosition = 'relative' | 'fixed'

export interface FloatButtonProps {
  position?: FloatButtonPosition
  right?: number
  bottom?: number
  width?: number
  height?: number
  shape?: FloatButtonShape
  type?: FloatButtonType
  icon?: string
  description?: string
  badge?: string
  disabled?: boolean
}
