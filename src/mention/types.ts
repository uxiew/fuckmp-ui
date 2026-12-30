export type MentionInputType = 'input' | 'textarea'

export interface MentionOption {
  label: string
  value: string
  avatarText?: string
  disabled?: boolean
}

export interface MentionProps {
  options?: MentionOption[]
  prefix?: string
  separator?: string
  type?: MentionInputType
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
}
