export type BadgeType = 'default' | 'success' | 'error' | 'warning' | 'info'

export interface BadgeProps {
  value?: string | number
  max?: number
  dot?: boolean
  processing?: boolean
  show?: boolean
  showZero?: boolean
  type?: BadgeType
}
