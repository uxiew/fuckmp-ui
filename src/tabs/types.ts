export type TabsType = 'line' | 'bar' | 'card' | 'segment'
export type TabsSize = 'small' | 'medium' | 'large'
export type TabsJustifyContent =
  | 'flex-start'
  | 'center'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'

export interface TabOption {
  name: string
  tab: string
  disabled?: boolean
  closable?: boolean
}

export interface RegisteredTabPane {
  id: string
  name: string
  tab: string
  disabled: boolean
  closable: boolean
}

export interface TabsContext {
  activeValue: { value: string }
  animated: { value: boolean }
  panePhase: { value: number }
  registerPane: (pane: RegisteredTabPane) => void
  updatePane: (pane: RegisteredTabPane) => void
  unregisterPane: (id: string) => void
}

export interface TabsProps {
  options?: TabOption[]
  defaultValue?: string
  type?: TabsType
  size?: TabsSize
  justifyContent?: TabsJustifyContent
  animated?: boolean
  closable?: boolean
  addable?: boolean
}
