export type ProgressStatus = 'default' | 'success' | 'error' | 'warning' | 'info'
export type ProgressIndicatorPlacement = 'outside' | 'inside'

export interface ProgressProps {
  percentage?: number
  status?: ProgressStatus
  processing?: boolean
  indicatorPlacement?: ProgressIndicatorPlacement
  showIndicator?: boolean
  height?: number
}
