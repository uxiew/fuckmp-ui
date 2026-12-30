import { onUnmounted, ref } from 'vue'
import type { NotificationOpenOptions, NotificationType } from './types'

export function useNotification(defaultDuration = 3500) {
  const notificationShow = ref(false)
  const notificationType = ref<NotificationType>('default')
  const notificationTitle = ref('')
  const notificationDescription = ref('')
  const notificationContent = ref('')
  const notificationMeta = ref('')
  const notifySeq = ref(0)

  function openNotification(nextType: NotificationType, options: NotificationOpenOptions) {
    const nextSeq = notifySeq.value + 1
    notifySeq.value = nextSeq
    notificationType.value = nextType
    notificationTitle.value = options.title ?? ''
    notificationDescription.value = options.description ?? ''
    notificationContent.value = options.content ?? ''
    notificationMeta.value = options.meta ?? ''
    notificationShow.value = true
    const wait = typeof options.duration === 'number' ? options.duration : defaultDuration
    if (wait > 0 && typeof setTimeout === 'function') {
      setTimeout(() => {
        if (notifySeq.value === nextSeq) {
          notificationShow.value = false
        }
      }, wait)
    }
  }

  function info(options: NotificationOpenOptions) {
    openNotification('info', options)
  }

  function success(options: NotificationOpenOptions) {
    openNotification('success', options)
  }

  function warning(options: NotificationOpenOptions) {
    openNotification('warning', options)
  }

  function error(options: NotificationOpenOptions) {
    openNotification('error', options)
  }

  function hideNotification() {
    notifySeq.value = notifySeq.value + 1
    notificationShow.value = false
  }

  onUnmounted(() => {
    notifySeq.value = notifySeq.value + 1
    notificationShow.value = false
  })

  return {
    notificationShow,
    notificationType,
    notificationTitle,
    notificationDescription,
    notificationContent,
    notificationMeta,
    openNotification,
    info,
    success,
    warning,
    error,
    hideNotification
  }
}
