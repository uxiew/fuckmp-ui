export interface ImageGroupItem {
  key?: string
  src: string
  caption?: string
}

export interface ImageGroupProps {
  urls?: string[]
  items?: ImageGroupItem[]
  columns?: number
  gap?: number
  height?: number
  radius?: number
  mode?: string
  previewDisabled?: boolean
}
