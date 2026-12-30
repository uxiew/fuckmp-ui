import type { ComputedRef, Ref } from 'vue'

export type AnchorType = 'rail' | 'block'

export interface AnchorItem {
  title: string
  href: string
  indent?: number
  disabled?: boolean
}

export interface AnchorContext {
  value: Ref<string>
  showBackground: ComputedRef<boolean>
  select: (href: string) => void
}

export interface AnchorProps {
  items?: AnchorItem[]
  type?: AnchorType
  showRail?: boolean
  showBackground?: boolean
  affix?: boolean
  top?: number
}
