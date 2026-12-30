export type MenuMode = 'vertical' | 'horizontal'

export interface MenuOption {
  key: string
  label: string
  icon?: string
  badge?: string
  disabled?: boolean
  children?: MenuOption[]
}

export interface MenuProps {
  options?: MenuOption[]
  mode?: MenuMode
  accordion?: boolean
  collapsed?: boolean
  indent?: number
  inverted?: boolean
}
