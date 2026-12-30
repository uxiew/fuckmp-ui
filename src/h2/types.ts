export type HeadingType = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'
export type HeadingPrefix = 'bar' | ''

export interface H2Props {
  type?: HeadingType
  prefix?: HeadingPrefix
  alignText?: boolean
}
