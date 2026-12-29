export type PaginationSize = 'small' | 'medium' | 'large'

export interface PaginationProps {
  pageCount?: number
  itemCount?: number
  pageSize?: number
  pageSlot?: number
  simple?: boolean
  disabled?: boolean
  size?: PaginationSize
  prevText?: string
  nextText?: string
}
