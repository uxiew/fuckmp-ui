import type { Ref } from 'vue'
import type { CheckboxValue } from '../checkbox/types'

export interface CheckboxGroupProps {
  disabled?: boolean
  min?: number
  max?: number
}

export interface CheckboxGroupContext {
  value: Readonly<Ref<CheckboxValue[]>>
  disabled: Readonly<Ref<boolean>>
  min?: Readonly<Ref<number>>
  max?: Readonly<Ref<number>>
  toggle: (item: CheckboxValue, checked: boolean) => void
}
