export type InputSize = 'tiny' | 'small' | 'medium' | 'large'
export type InputType = 'text' | 'password' | 'textarea'
export type InputStatus = 'success' | 'warning' | 'error'
export type InputPasswordToggleTrigger = 'click' | 'mousedown' | ''

export interface InputProps {
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  round?: boolean
  size?: InputSize
  type?: InputType
  status?: InputStatus
  maxlength?: number
  showCount?: boolean
  showPasswordOn?: InputPasswordToggleTrigger
  rows?: number
  autosize?: boolean
  loading?: boolean
}

export interface InputInst {
  focus: () => void
  blur: () => void
  clear: () => void
}
