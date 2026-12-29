export type MessageType = 'info' | 'success' | 'warning' | 'error' | 'loading'

export interface MessageProps {
  type?: MessageType
  content?: string
  closable?: boolean
  safeAreaInsetTop?: boolean
  topOffset?: number
}
