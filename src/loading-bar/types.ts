export type LoadingBarStatus = 'loading' | 'finish' | 'error'

export interface LoadingBarProps {
  active?: boolean
  status?: LoadingBarStatus
  progress?: number
  height?: number
  safeAreaInsetTop?: boolean
  inline?: boolean
}
