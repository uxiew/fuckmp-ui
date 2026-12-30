export type FloatGroupShape = 'circle' | 'square'
export type FloatGroupPosition = 'relative' | 'fixed'

export interface FloatButtonGroupProps {
  position?: FloatGroupPosition
  right?: number
  bottom?: number
  shape?: FloatGroupShape
  expandable?: boolean
  triggerIcon?: string
}
