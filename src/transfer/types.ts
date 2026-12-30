export type TransferValue = string | number

export interface TransferOption {
  label: string
  value: TransferValue
  disabled?: boolean
}

export interface TransferProps {
  options?: TransferOption[]
  sourceTitle?: string
  targetTitle?: string
  sourceFilterable?: boolean
  filterPlaceholder?: string
  clearable?: boolean
  disabled?: boolean
}
