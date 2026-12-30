export interface VirtualListItem {
  key: string | number
  label: string
  description?: string
  extra?: string
}

export interface VirtualListProps {
  items?: VirtualListItem[]
  itemSize?: number
  height?: number
  overscan?: number
}
