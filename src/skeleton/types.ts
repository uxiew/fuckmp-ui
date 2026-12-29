export type SkeletonSize = 'small' | 'medium' | 'large'

export interface SkeletonProps {
  text?: boolean
  repeat?: number
  animated?: boolean
  round?: boolean
  circle?: boolean
  sharp?: boolean
  size?: SkeletonSize
  width?: string
  height?: string
}
