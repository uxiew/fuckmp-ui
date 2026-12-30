export type DataTableAlign = 'left' | 'center' | 'right'
export type DataTableSize = 'small' | 'medium' | 'large'

export interface DataTableColumn {
  key: string
  title: string
  width?: number | string
  align?: DataTableAlign
  ellipsis?: boolean
}

export interface DataTableRowClickPayload {
  row: Record<string, unknown>
  rowIndex: number
}

export interface DataTableProps {
  columns?: DataTableColumn[]
  data?: Record<string, unknown>[]
  rowKey?: string
  bordered?: boolean
  striped?: boolean
  singleLine?: boolean
  size?: DataTableSize
  loading?: boolean
  emptyText?: string
  maxHeight?: string
}
