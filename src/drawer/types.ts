export type DrawerPlacement = 'right' | 'left' | 'top' | 'bottom'

export interface DrawerContext {
  closeDrawer: () => void
}

export interface DrawerProps {
  placement?: DrawerPlacement
  title?: string
  width?: number | string
  defaultWidth?: number | string
  height?: number | string
  defaultHeight?: number | string
  closable?: boolean
  maskClosable?: boolean
  showMask?: boolean
  round?: boolean
}
