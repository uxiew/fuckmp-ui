export type CalendarFirstDay = 0 | 1

export interface CalendarPanelInfo {
  year: number
  month: number
}

export interface CalendarProps {
  minDate?: string
  maxDate?: string
  readonly?: boolean
  showTodayButton?: boolean
  firstDayOfWeek?: CalendarFirstDay
  todayText?: string
}
