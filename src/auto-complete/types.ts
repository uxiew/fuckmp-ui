export type AutoCompleteSize = 'small' | 'medium' | 'large'
export type AutoCompleteStatus = 'default' | 'warning' | 'error'

export interface AutoCompleteOptionObject {
  label: string
  value: string
  disabled?: boolean
}

export type AutoCompleteOption = string | AutoCompleteOptionObject

export interface AutoCompleteProps {
  options?: AutoCompleteOption[]
  placeholder?: string
  clearable?: boolean
  disabled?: boolean
  size?: AutoCompleteSize
  status?: AutoCompleteStatus
  emptyText?: string
  showEmpty?: boolean
}
