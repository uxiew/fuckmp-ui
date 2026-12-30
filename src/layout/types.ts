export type LayoutSiderPlacement = 'left' | 'right'

export interface LayoutProps {
  hasSider?: boolean
  embedded?: boolean
  siderPlacement?: LayoutSiderPlacement
}
