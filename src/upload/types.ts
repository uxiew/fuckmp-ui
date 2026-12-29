export type UploadFileStatus = 'pending' | 'uploading' | 'finished' | 'error'
export type UploadAccept = 'image' | 'video' | 'media'

export interface UploadFileInfo {
  id: string
  name: string
  url?: string
  status?: UploadFileStatus
  percentage?: number
}

export interface UploadProps {
  max?: number
  multiple?: boolean
  accept?: UploadAccept
  disabled?: boolean
  showRemoveButton?: boolean
  triggerText?: string
}
