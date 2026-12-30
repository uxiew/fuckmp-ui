export type PopselectPlacement = 'top' | 'bottom' | 'left' | 'right'
export type PopselectValue = string | number

export interface PopselectOption {
  label: string
  value: PopselectValue
  disabled?: boolean
}

export interface PopselectProps {
  options?: PopselectOption[]
  multiple?: boolean
  placement?: PopselectPlacement
  scrollable?: boolean
  maxHeight?: number
  disabled?: boolean
  emptyText?: string
  width?: number
}
