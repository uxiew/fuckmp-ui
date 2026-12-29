import type { Ref } from 'vue'

export type StepsStatus = 'process' | 'finish' | 'error' | 'wait'
export type StepsSize = 'small' | 'medium'

export interface StepsContext {
  current: Readonly<Ref<number>>
  status: Readonly<Ref<StepsStatus>>
  vertical: Readonly<Ref<boolean>>
  size: Readonly<Ref<StepsSize>>
  selectStep: (index: number) => void
}

export interface StepsProps {
  status?: StepsStatus
  vertical?: boolean
  size?: StepsSize
}
