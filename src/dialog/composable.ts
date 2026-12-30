import { ref } from 'vue'
import type { DialogOpenOptions, DialogType } from './types'

export function useDialog() {
  const dialogShow = ref(false)
  const dialogType = ref<DialogType>('default')
  const dialogTitle = ref('')
  const dialogContent = ref('')
  const dialogPositiveText = ref('确认')
  const dialogNegativeText = ref('取消')
  const dialogLoading = ref(false)

  function openDialog(nextType: DialogType, options: DialogOpenOptions) {
    dialogType.value = nextType
    dialogTitle.value = options.title ?? ''
    dialogContent.value = options.content ?? ''
    dialogPositiveText.value = options.positiveText ?? '确认'
    dialogNegativeText.value = options.negativeText ?? ''
    dialogLoading.value = false
    dialogShow.value = true
  }

  function info(options: DialogOpenOptions) {
    openDialog('info', options)
  }

  function success(options: DialogOpenOptions) {
    openDialog('success', options)
  }

  function warning(options: DialogOpenOptions) {
    openDialog('warning', options)
  }

  function error(options: DialogOpenOptions) {
    openDialog('error', options)
  }

  function closeDialog() {
    dialogLoading.value = false
    dialogShow.value = false
  }

  return {
    dialogShow,
    dialogType,
    dialogTitle,
    dialogContent,
    dialogPositiveText,
    dialogNegativeText,
    dialogLoading,
    openDialog,
    info,
    success,
    warning,
    error,
    closeDialog
  }
}
