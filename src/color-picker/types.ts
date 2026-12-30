export type ColorPickerSize = 'small' | 'medium' | 'large'

export interface ColorPickerProps {
  swatches?: string[]
  showAlpha?: boolean
  size?: ColorPickerSize
  disabled?: boolean
  title?: string
}
