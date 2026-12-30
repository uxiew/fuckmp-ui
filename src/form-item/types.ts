import type {
  FormFieldCheckOutcome,
  FormItemRule,
  FormLabelAlign,
  FormLabelPlacement,
  FormSize,
  FormValidationStatus
} from '../form/types'

export interface FormItemInst {
  validate: (trigger?: string) => Promise<FormFieldCheckOutcome>
  restoreValidation: () => void
}

export interface FormItemContext {
  disabled: { value: boolean }
  size: { value: FormSize }
  status: { value: FormValidationStatus | '' }
  notifyBlur: () => void
  notifyChange: () => void
}

export interface FormItemProps {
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
