import type {
  FormItemRule,
  FormLabelAlign,
  FormLabelPlacement,
  FormSize,
  FormValidationStatus
} from '../form/types'

export interface FormItemGiProps {
  span?: number
  cols?: number
  offset?: number
  xGap?: number
  suffix?: boolean
  label?: string
  path?: string
  rule?: FormItemRule | FormItemRule[]
  required?: boolean
  disabled?: boolean
  feedback?: string
  validationStatus?: FormValidationStatus
  showFeedback?: boolean
  showLabel?: boolean
  showRequireMark?: boolean
  size?: FormSize
  labelPlacement?: FormLabelPlacement
  labelWidth?: number | string
  labelAlign?: FormLabelAlign
}
