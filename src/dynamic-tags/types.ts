export type DynamicTagsSize = 'small' | 'medium' | 'large'
export type DynamicTagsType = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error'

export interface DynamicTagsProps {
  max?: number
  size?: DynamicTagsSize
  type?: DynamicTagsType
  closable?: boolean
  disabled?: boolean
  round?: boolean
  addText?: string
  inputPlaceholder?: string
}
