export type TimeDisplayType = 'datetime' | 'date' | 'relative'

export interface TimeProps {
  time?: number | string
  to?: number | string
  type?: TimeDisplayType
  format?: string
  unix?: boolean
  utcOffset?: number
}
