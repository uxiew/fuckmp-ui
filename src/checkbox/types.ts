export type CheckboxValue = string | number | boolean
export type CheckboxSize = 'small' | 'medium' | 'large'

export interface CheckboxProps {
  value?: CheckboxValue
  label?: string
  disabled?: boolean
  indeterminate?: boolean
  checkedValue?: CheckboxValue
  uncheckedValue?: CheckboxValue
  size?: CheckboxSize
}
