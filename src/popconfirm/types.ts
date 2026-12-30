export type PopconfirmPlacement = 'top' | 'bottom' | 'left' | 'right'
export type PopconfirmType = 'warning' | 'info' | 'error' | 'success'

export interface PopconfirmProps {
  content?: string
  placement?: PopconfirmPlacement
  positiveText?: string
  negativeText?: string
  showIcon?: boolean
  showArrow?: boolean
  type?: PopconfirmType
  disabled?: boolean
  width?: number
}
