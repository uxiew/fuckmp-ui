export interface TreeSelectOption {
  key: string
  label: string
  disabled?: boolean
  children?: TreeSelectOption[]
}

export interface TreeSelectProps {
  options?: TreeSelectOption[]
  multiple?: boolean
  filterable?: boolean
  clearable?: boolean
  defaultExpandAll?: boolean
  placeholder?: string
  filterPlaceholder?: string
  title?: string
  disabled?: boolean
}
