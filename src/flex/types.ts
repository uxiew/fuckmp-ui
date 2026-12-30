export type FlexSize = 'small' | 'medium' | 'large' | number

export interface FlexProps {
  size?: FlexSize
  vertical?: boolean
  reverse?: boolean
  justify?: string
  align?: string
  wrap?: boolean
}
