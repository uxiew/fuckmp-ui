export type RateSize = 'small' | 'medium' | 'large' | number

export interface RateProps {
  count?: number
  size?: RateSize
  readonly?: boolean
  disabled?: boolean
  clearable?: boolean
  color?: string
}
