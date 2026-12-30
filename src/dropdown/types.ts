export type DropdownPlacement = 'bottom' | 'bottom-start' | 'bottom-end' | 'top'
export type DropdownTrigger = 'click' | 'manual'
export type DropdownKey = string | number

export interface DropdownOption {
  key?: DropdownKey
  label?: string
  type?: 'option' | 'divider' | 'group'
  icon?: string
  disabled?: boolean
  danger?: boolean
}

export interface DropdownProps {
  options?: DropdownOption[]
  placement?: DropdownPlacement
  trigger?: DropdownTrigger
  showArrow?: boolean
  disabled?: boolean
  width?: number
}
