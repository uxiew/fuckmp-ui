export type ActionSheetKey = string | number
export type ActionSheetOptionType = 'default' | 'primary' | 'warning' | 'error'

export interface ActionSheetOption {
  label: string
  key: ActionSheetKey
  description?: string
  type?: ActionSheetOptionType
  disabled?: boolean
}

export interface ActionSheetProps {
  title?: string
  description?: string
  options?: ActionSheetOption[]
  cancelText?: string
  showCancel?: boolean
  closeOnSelect?: boolean
  maskClosable?: boolean
}
