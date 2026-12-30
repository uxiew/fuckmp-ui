export type ProgressType = 'line' | 'circle' | 'dashboard'
export type ProgressStatus = 'default' | 'success' | 'error' | 'warning' | 'info'
export type ProgressIndicatorPlacement = 'outside' | 'inside'

export interface ProgressProps {
  type?: ProgressType
  percentage?: number
  status?: ProgressStatus
  processing?: boolean
  indicatorPlacement?: ProgressIndicatorPlacement
  showIndicator?: boolean
  height?: number
  strokeWidth?: number
  color?: string
  railColor?: string
  unit?: string
  gapDegree?: number
}
