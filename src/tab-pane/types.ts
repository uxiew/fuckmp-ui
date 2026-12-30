export type TabPaneDisplayDirective = 'if' | 'show' | 'show:lazy'

export interface TabPaneProps {
  name: string
  tab?: string
  disabled?: boolean
  closable?: boolean
  displayDirective?: TabPaneDisplayDirective
}
