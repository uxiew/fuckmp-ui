import type { Ref } from 'vue'

export type TimelineSize = 'medium' | 'large'
export type TimelineItemType = 'default' | 'success' | 'error' | 'warning' | 'info'
export type TimelineLineType = 'default' | 'dashed'

export interface TimelineProps {
  horizontal?: boolean
  size?: TimelineSize
  iconSize?: number
}

export interface TimelineContext {
  horizontal: Ref<boolean>
  size: Ref<TimelineSize>
  iconSize: Ref<number>
}
