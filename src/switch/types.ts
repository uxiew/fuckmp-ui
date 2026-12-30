export type SwitchSize = 'small' | 'medium' | 'large'
export type SwitchValue = boolean | string | number

export interface SwitchProps {
  disabled?: boolean
  loading?: boolean
  round?: boolean
  rubberBand?: boolean
  checkedValue?: SwitchValue
  uncheckedValue?: SwitchValue
  size?: SwitchSize
}
