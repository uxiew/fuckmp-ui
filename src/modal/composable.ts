import { ref } from 'vue'
import type { ModalOpenOptions, ModalPreset, ModalType } from './types'

export function useModal() {
  const modalShow = ref(false)
  const modalPreset = ref<ModalPreset>('dialog')
  const modalType = ref<ModalType>('default')
  const modalTitle = ref('')
  const modalContent = ref('')
  const modalPositiveText = ref('')
  const modalNegativeText = ref('')
  const modalClosable = ref(true)
  const modalMaskClosable = ref(true)
  const modalBordered = ref(false)
  const modalLoading = ref(false)

  function create(options: ModalOpenOptions) {
    modalPreset.value = options.preset ?? 'dialog'
    modalType.value = options.type ?? 'default'
    modalTitle.value = options.title ?? ''
    modalContent.value = options.content ?? ''
    modalPositiveText.value = options.positiveText ?? (modalPreset.value === 'dialog' ? '确认' : '')
    modalNegativeText.value = options.negativeText ?? ''
    modalClosable.value = options.closable ?? true
    modalMaskClosable.value = options.maskClosable ?? true
    modalBordered.value = options.bordered ?? false
    modalLoading.value = false
    modalShow.value = true
  }

  function closeModal() {
    modalLoading.value = false
    modalShow.value = false
  }

  function destroyAll() {
    modalLoading.value = false
    modalShow.value = false
  }

  return {
    modalShow,
    modalPreset,
    modalType,
    modalTitle,
    modalContent,
    modalPositiveText,
    modalNegativeText,
    modalClosable,
    modalMaskClosable,
    modalBordered,
    modalLoading,
    create,
    closeModal,
    destroyAll
  }
}
