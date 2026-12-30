export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'
export type TooltipTrigger = 'click' | 'manual'

export interface TooltipProps {
  content?: string
  placement?: TooltipPlacement
  trigger?: TooltipTrigger
  showArrow?: boolean
  disabled?: boolean
  maxWidth?: number
  duration?: number
}
