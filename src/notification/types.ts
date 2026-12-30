export type NotificationType = 'default' | 'info' | 'success' | 'warning' | 'error'
export type NotificationPlacement = 'top' | 'top-right' | 'bottom'

export interface NotificationOpenOptions {
  title?: string
  description?: string
  content?: string
  meta?: string
  duration?: number
}

export interface NotificationProps {
  type?: NotificationType
  title?: string
  description?: string
  content?: string
  meta?: string
  closable?: boolean
  placement?: NotificationPlacement
  safeAreaInsetTop?: boolean
  topOffset?: number
  inline?: boolean
}
