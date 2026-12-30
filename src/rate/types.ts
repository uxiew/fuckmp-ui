export type RateSize = 'small' | 'medium' | 'large' | number

export interface RateProps {
  count?: number
  size?: RateSize
  allowHalf?: boolean
  readonly?: boolean
  disabled?: boolean
  clearable?: boolean
  color?: string
}
