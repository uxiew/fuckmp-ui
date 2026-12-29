export type TimePickerSize = 'small' | 'medium' | 'large'
export type TimePickerStatus = 'success' | 'warning' | 'error'

export interface TimePickerProps {
  showSeconds?: boolean
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  placeholder?: string
  title?: string
  clearable?: boolean
  disabled?: boolean
  size?: TimePickerSize
  status?: TimePickerStatus
}
