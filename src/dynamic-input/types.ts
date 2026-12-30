export type DynamicInputPreset = 'input' | 'pair'

export interface DynamicInputPair {
  key: string
  value: string
}

export type DynamicInputItem = string | DynamicInputPair

export interface DynamicInputProps {
  preset?: DynamicInputPreset
  min?: number
  max?: number
  placeholder?: string
  keyPlaceholder?: string
  valuePlaceholder?: string
  showSortButton?: boolean
  disabled?: boolean
  createButtonText?: string
}
