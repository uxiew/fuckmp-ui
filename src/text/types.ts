export type TextType = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'
export type TextDepth = 1 | 2 | 3

export interface TextProps {
  text?: string
  type?: TextType
  depth?: TextDepth
  strong?: boolean
  italic?: boolean
  underline?: boolean
  strikethrough?: boolean
  code?: boolean
  selectable?: boolean
}
