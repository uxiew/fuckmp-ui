export type DialogType = 'default' | 'info' | 'success' | 'warning' | 'error'
export type DialogIconPlacement = 'left' | 'top'

export interface DialogOpenOptions {
  title?: string
  content?: string
  positiveText?: string
  negativeText?: string
}

export interface DialogProps {
  type?: DialogType
  title?: string
  content?: string
  positiveText?: string
  negativeText?: string
  iconPlacement?: DialogIconPlacement
  closable?: boolean
  maskClosable?: boolean
  bordered?: boolean
  loading?: boolean
  inline?: boolean
}
