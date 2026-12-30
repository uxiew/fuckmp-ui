export type CarouselDirection = 'horizontal' | 'vertical'
export type CarouselDotType = 'dot' | 'line'
export type CarouselDotPlacement = 'bottom' | 'top' | 'left' | 'right'

export interface CarouselSlide {
  key?: string | number
  src?: string
  title?: string
  description?: string
  background?: string
}

export interface CarouselProps {
  slides?: CarouselSlide[]
  autoplay?: boolean
  interval?: number
  duration?: number
  loop?: boolean
  direction?: CarouselDirection
  showDots?: boolean
  dotType?: CarouselDotType
  dotPlacement?: CarouselDotPlacement
  showArrow?: boolean
  height?: string
  borderRadius?: string
  touchable?: boolean
}
