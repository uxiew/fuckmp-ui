export type DatePickerType = 'date' | 'year-month' | 'year'
export type DatePickerSize = 'small' | 'medium' | 'large'
export type DatePickerStatus = 'success' | 'warning' | 'error'

export interface DatePickerProps {
  type?: DatePickerType
  minYear?: number
  maxYear?: number
  placeholder?: string
  title?: string
  clearable?: boolean
  disabled?: boolean
  size?: DatePickerSize
  status?: DatePickerStatus
}
