export interface NavBarProps {
  title?: string
  backText?: string
  showBack?: boolean
  bordered?: boolean
  safeAreaInsetTop?: boolean
  capsulePadding?: boolean
  autoNavigateBack?: boolean
  height?: number
}

export interface NavBarMenuRect {
  left: number
  width: number
  top: number
  height: number
}

export interface NavBarWindowInfo {
  statusBarHeight?: number
  windowWidth?: number
}

export interface NavBarWeChatHost {
  getWindowInfo?: () => NavBarWindowInfo
  getMenuButtonBoundingClientRect?: () => NavBarMenuRect
  navigateBack?: (options?: { delta?: number }) => void
}
