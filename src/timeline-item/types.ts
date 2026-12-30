import type { TimelineItemType, TimelineLineType } from '../timeline/types'

export interface TimelineItemProps {
  type?: TimelineItemType
  title?: string
  content?: string
  time?: string
  lineType?: TimelineLineType
  color?: string
  last?: boolean
}
