export type ModalPreset = 'dialog' | 'card'
export type ModalPosition = 'center' | 'bottom' | 'top' | 'right'

export interface ModalProps {
  preset?: ModalPreset
  title?: string
  content?: string
  closable?: boolean
  maskClosable?: boolean
  positiveText?: string
  negativeText?: string
  position?: ModalPosition
  round?: boolean
}
