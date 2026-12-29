import type { StepsStatus } from '../steps/types'

export interface StepProps {
  index?: number
  title?: string
  description?: string
  status?: StepsStatus
  disabled?: boolean
  clickable?: boolean
  last?: boolean
}
