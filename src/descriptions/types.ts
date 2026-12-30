import type { Ref } from 'vue'

export type DescriptionsLabelPlacement = 'top' | 'left'
export type DescriptionsLabelAlign = 'left' | 'center' | 'right'
export type DescriptionsSize = 'small' | 'medium' | 'large'

export interface DescriptionsProps {
  title?: string
  column?: number
  bordered?: boolean
  labelPlacement?: DescriptionsLabelPlacement
  labelAlign?: DescriptionsLabelAlign
  size?: DescriptionsSize
  separator?: string
}

export interface DescriptionsContext {
  column: Ref<number>
  bordered: Ref<boolean>
  labelPlacement: Ref<DescriptionsLabelPlacement>
  labelAlign: Ref<DescriptionsLabelAlign>
  size: Ref<DescriptionsSize>
  separator: Ref<string>
}
