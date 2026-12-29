import type { CollapseName } from '../collapse/types'

export interface CollapseItemProps {
  title?: string
  name: CollapseName
  disabled?: boolean
}
