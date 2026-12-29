export type ResultStatus = 'info' | 'success' | 'warning' | 'error' | '404' | '403' | '500'
export type ResultSize = 'small' | 'medium' | 'large'

export interface ResultProps {
  status?: ResultStatus
  title?: string
  description?: string
  size?: ResultSize
}
