export type IconDepth = 1 | 2 | 3 | 4 | 5

export interface IconProps {
  name?: string
  src?: string
  size?: number | string
  color?: string
  depth?: IconDepth
  rotate?: number
  spin?: boolean
}
