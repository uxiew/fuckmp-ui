export type CountdownPrecision = 0 | 1 | 2 | 3

export interface CountdownProps {
  duration?: number
  active?: boolean
  precision?: CountdownPrecision
  showDays?: boolean
}
