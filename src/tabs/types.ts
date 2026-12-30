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
}

export interface TabsProps {
  options?: TabOption[]
  type?: TabsType
  size?: TabsSize
  justifyContent?: TabsJustifyContent
  animated?: boolean
}
