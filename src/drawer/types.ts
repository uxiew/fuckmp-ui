export type DrawerPlacement = 'right' | 'left' | 'top' | 'bottom'

export interface DrawerProps {
  placement?: DrawerPlacement
  title?: string
  width?: number | string
  height?: number | string
  closable?: boolean
  maskClosable?: boolean
  round?: boolean
}
