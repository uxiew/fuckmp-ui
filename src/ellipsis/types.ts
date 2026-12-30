export type EllipsisExpandTrigger = 'click' | ''

export interface EllipsisProps {
  text?: string
  lineClamp?: number
  expandTrigger?: EllipsisExpandTrigger
}
