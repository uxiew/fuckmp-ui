import { onUnmounted, ref } from 'vue'
import type { MessageType } from './types'

export function useMessage(defaultDuration = 2200) {
  const messageShow = ref(false)
  const messageType = ref<MessageType>('info')
  const messageContent = ref('')
  const messageSeq = ref(0)

  function openMessage(nextType: MessageType, text: string, customDuration?: number) {
    const nextSeq = messageSeq.value + 1
    messageSeq.value = nextSeq
    messageType.value = nextType
    messageContent.value = text
    messageShow.value = true
    const wait = typeof customDuration === 'number' ? customDuration : defaultDuration
    if (wait > 0) {
      setTimeout(() => {
        if (messageSeq.value === nextSeq) {
          messageShow.value = false
        }
      }, wait)
    }
  }

  function info(text: string, duration?: number) {
    openMessage('info', text, duration)
  }

  function success(text: string, duration?: number) {
    openMessage('success', text, duration)
  }

  function warning(text: string, duration?: number) {
    openMessage('warning', text, duration)
  }

  function error(text: string, duration?: number) {
    openMessage('error', text, duration)
  }

  function loading(text: string, duration = 0) {
    openMessage('loading', text, duration)
  }

  function hideMessage() {
    messageSeq.value = messageSeq.value + 1
    messageShow.value = false
  }

  onUnmounted(() => {
    messageSeq.value = messageSeq.value + 1
    messageShow.value = false
  })

  return {
    messageShow,
    messageType,
    messageContent,
    openMessage,
    info,
    success,
    warning,
    error,
    loading,
    hideMessage
  }
}
