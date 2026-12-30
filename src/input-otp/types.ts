export type InputOtpSize = 'small' | 'medium' | 'large'
export type InputOtpStatus = 'default' | 'warning' | 'error'
export type InputOtpType = 'number' | 'text'

export interface InputOtpProps {
  length?: number
  mask?: boolean
  type?: InputOtpType
  size?: InputOtpSize
  status?: InputOtpStatus
  disabled?: boolean
  block?: boolean
  gap?: number
  placeholder?: string
}
