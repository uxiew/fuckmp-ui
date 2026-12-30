export type HeadingType = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'
export type HeadingPrefix = 'bar' | ''

export interface H3Props {
  type?: HeadingType
  prefix?: HeadingPrefix
  alignText?: boolean
}
