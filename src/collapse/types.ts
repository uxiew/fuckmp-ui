import type { Ref } from 'vue'

export type CollapseName = string | number
export type CollapseArrowPlacement = 'left' | 'right'

export interface CollapseProps {
  accordion?: boolean
  disabled?: boolean
  bordered?: boolean
  arrowPlacement?: CollapseArrowPlacement
}

export interface CollapseItemHeaderClickInfo {
  name: CollapseName
  expanded: boolean
}

export interface CollapseContext {
  expandedNames: Readonly<Ref<CollapseName[]>>
  disabled: Readonly<Ref<boolean>>
  arrowPlacement?: Readonly<Ref<CollapseArrowPlacement>>
  toggleItem: (name: CollapseName) => void
}
