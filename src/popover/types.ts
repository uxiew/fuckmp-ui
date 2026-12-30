export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right'
export type PopoverTheme = 'light' | 'dark'
export type PopoverTrigger = 'click' | 'manual'

export interface PopoverProps {
  title?: string
  content?: string
  placement?: PopoverPlacement
  theme?: PopoverTheme
  trigger?: PopoverTrigger
  showArrow?: boolean
  disabled?: boolean
  width?: string
}
