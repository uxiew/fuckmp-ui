export type GradientTextType = 'primary' | 'info' | 'success' | 'warning' | 'error'

export interface GradientTextProps {
  text?: string
  type?: GradientTextType
  size?: number | string
  deg?: number
  from?: string
  to?: string
}
