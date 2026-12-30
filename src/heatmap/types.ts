export interface HeatmapDatum {
  date: string
  value: number
}

export interface HeatmapProps {
  data?: HeatmapDatum[]
  weeks?: number
  colors?: string[]
  showWeekLabels?: boolean
  showColorIndicator?: boolean
  lessText?: string
  moreText?: string
  unit?: string
}
