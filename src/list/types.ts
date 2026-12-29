export interface ListContext {
  hoverable: { value: boolean }
  clickable: { value: boolean }
  showDivider: { value: boolean }
}

export interface ListProps {
  bordered?: boolean
  hoverable?: boolean
  clickable?: boolean
  showDivider?: boolean
}
