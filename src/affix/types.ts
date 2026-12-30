export type AffixPosition = 'top' | 'bottom'

export interface AffixProps {
  top?: number
  bottom?: number
  position?: AffixPosition
  fixed?: boolean
  zIndex?: number
  background?: string
  bordered?: boolean
}
