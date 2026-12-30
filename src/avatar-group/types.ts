export type AvatarGroupSize = 'small' | 'medium' | 'large' | number

export interface AvatarGroupOption {
  key?: string
  name?: string
  src?: string
  text?: string
  background?: string
}

export interface AvatarGroupProps {
  options?: AvatarGroupOption[]
  max?: number
  size?: AvatarGroupSize
  round?: boolean
  expandOnTap?: boolean
}
