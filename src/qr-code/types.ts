export type QrErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H'

export interface QrCodeProps {
  value?: string
  size?: number
  color?: string
  backgroundColor?: string
  padding?: number
  errorCorrectionLevel?: QrErrorCorrectionLevel
  iconSrc?: string
  iconSize?: number
  iconBackgroundColor?: string
  iconBorderRadius?: number
}
