export type TableSize = 'small' | 'medium' | 'large'
export type TableCell = string | number

export interface TableProps {
  headers?: string[]
  rows?: TableCell[][]
  bordered?: boolean
  striped?: boolean
  singleLine?: boolean
  singleColumn?: boolean
  size?: TableSize
}
