export type TreeKey = string | number

export interface TreeOption {
  key: TreeKey
  label: string
  disabled?: boolean
  children?: TreeOption[]
}

export interface TreeProps {
  data?: TreeOption[]
  selectable?: boolean
  multiple?: boolean
  checkable?: boolean
  accordion?: boolean
  blockLine?: boolean
  defaultExpandAll?: boolean
  indent?: number
  pattern?: string
  emptyText?: string
}
