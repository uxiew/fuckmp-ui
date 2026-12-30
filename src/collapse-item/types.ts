import type { CollapseArrowPlacement, CollapseName } from '../collapse/types'

export interface CollapseItemProps {
  title?: string
  name: CollapseName
  disabled?: boolean
  arrowPlacement?: CollapseArrowPlacement
}
