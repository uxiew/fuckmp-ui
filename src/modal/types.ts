export type ModalPreset = 'dialog' | 'card'
export type ModalPosition = 'center' | 'bottom' | 'top' | 'right'
export type ModalType = 'default' | 'info' | 'success' | 'warning' | 'error'

export interface ModalOpenOptions {
  preset?: ModalPreset
  type?: ModalType
  title?: string
  content?: string
  positiveText?: string
  negativeText?: string
  closable?: boolean
  maskClosable?: boolean
  bordered?: boolean
}

export interface ModalProps {
  preset?: ModalPreset
  type?: ModalType
  title?: string
  content?: string
  closable?: boolean
  maskClosable?: boolean
  bordered?: boolean
  loading?: boolean
  positiveText?: string
  negativeText?: string
  position?: ModalPosition
  round?: boolean
}
