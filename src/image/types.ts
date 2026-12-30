export type ImageObjectFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export interface ImageProps {
  src?: string
  fallbackSrc?: string
  previewSrc?: string
  previewDisabled?: boolean
  objectFit?: ImageObjectFit
  width?: string | number
  height?: string | number
  round?: boolean
  radius?: string
  lazy?: boolean
  alt?: string
}
