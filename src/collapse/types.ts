import type { Ref } from 'vue'

export type CollapseName = string | number

export interface CollapseProps {
  accordion?: boolean
  disabled?: boolean
  bordered?: boolean
}

export interface CollapseItemHeaderClickInfo {
  name: CollapseName
  expanded: boolean
}

export interface CollapseContext {
  expandedNames: Readonly<Ref<CollapseName[]>>
  disabled: Readonly<Ref<boolean>>
  toggleItem: (name: CollapseName) => void
}
