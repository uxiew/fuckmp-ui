export type CascaderValue = string | number
export type CascaderSize = 'small' | 'medium' | 'large'
export type CascaderStatus = 'success' | 'warning' | 'error'
export type CascaderCheckStrategy = 'child' | 'all'

export interface CascaderOption {
  label: string
  value: CascaderValue
  disabled?: boolean
  children?: CascaderOption[]
}

export interface CascaderProps {
  options?: CascaderOption[]
  placeholder?: string
  title?: string
  separator?: string
  checkStrategy?: CascaderCheckStrategy
  clearable?: boolean
  disabled?: boolean
  size?: CascaderSize
  status?: CascaderStatus
}
