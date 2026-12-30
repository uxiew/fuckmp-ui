export type FormSize = 'small' | 'medium' | 'large'
export type FormLabelPlacement = 'top' | 'left'
export type FormLabelAlign = 'left' | 'right'
export type FormValidationStatus = 'success' | 'warning' | 'error'
export type FormRuleType = 'string' | 'number' | 'boolean' | 'array' | 'object' | 'email' | 'url'
export type FormRuleLevel = 'error' | 'warning'

export interface FormItemRule {
  required?: boolean
  message?: string
  type?: FormRuleType
  len?: number
  min?: number
  max?: number
  whitespace?: boolean
  pattern?: string
  level?: FormRuleLevel
  trigger?: string | string[]
  validator?: (rule: FormItemRule, value: unknown) => boolean | Error | string
}

export type FormRules = Record<string, FormItemRule | FormItemRule[]>

export interface FormValidationError {
  path: string
  message: string
}

export interface FormValidateResult {
  valid: boolean
  errors: FormValidationError[]
  warnings?: FormValidationError[]
}

export interface FormInst {
  validate: () => Promise<FormValidateResult>
  restoreValidation: () => void
}

export interface FormFieldCheckOutcome {
  message: string
  level: FormRuleLevel
}

export interface FormRegisteredField {
  path: string
  runValidate: (trigger?: string) => string | FormFieldCheckOutcome
  clearValidate: () => void
}

export interface FormContext {
  model: { value: Record<string, unknown> | undefined }
  rules: { value: FormRules | undefined }
  disabled: { value: boolean }
  size: { value: FormSize }
  labelPlacement: { value: FormLabelPlacement }
  labelWidth: { value: number | string }
  labelAlign: { value: FormLabelAlign }
  showRequireMark: { value: boolean }
  registerField: (field: FormRegisteredField) => void
  unregisterField: (path: string) => void
}

export interface FormProps {
  model?: Record<string, unknown>
  rules?: FormRules
  disabled?: boolean
  size?: FormSize
  labelPlacement?: FormLabelPlacement
  labelWidth?: number | string
  labelAlign?: FormLabelAlign
  showRequireMark?: boolean
}
