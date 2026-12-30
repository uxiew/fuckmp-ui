export type InputNumberSize = 'tiny' | 'small' | 'medium' | 'large'
export type InputNumberStatus = 'success' | 'warning' | 'error'
export type InputNumberButtonPlacement = 'right' | 'both'

export interface InputNumberProps {
  min?: number
  max?: number
  step?: number
  precision?: number
  size?: InputNumberSize
  disabled?: boolean
  readonly?: boolean
  showButton?: boolean
  buttonPlacement?: InputNumberButtonPlacement
  placeholder?: string
  status?: InputNumberStatus
}
