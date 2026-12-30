export type AnchorOpenType = 'navigate' | 'redirect' | 'switchTab' | 'reLaunch' | 'navigateBack'

export interface AProps {
  href?: string
  openType?: AnchorOpenType
  underline?: boolean
}
