export type SelectValue = string | number
export type SelectModelValue = SelectValue | SelectValue[] | null
export type SelectSize = 'small' | 'medium' | 'large'
export type SelectStatus = 'success' | 'warning' | 'error'

export interface SelectOption {
  label: string
  value: SelectValue
  disabled?: boolean
}

export interface SelectProps {
  options?: SelectOption[]
  defaultValue?: SelectModelValue
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  multiple?: boolean
  filterable?: boolean
  maxTagCount?: number
  emptyText?: string
  size?: SelectSize
  status?: SelectStatus
  title?: string
}
