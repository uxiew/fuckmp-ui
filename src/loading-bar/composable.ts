import { onUnmounted, ref } from 'vue'
import type { LoadingBarStatus } from './types'

export function useLoadingBar() {
  const loadingBarActive = ref(false)
  const loadingBarStatus = ref<LoadingBarStatus>('loading')
  const loadingBarProgress = ref(0)
  const barSeq = ref(0)

  function start() {
    const seq = barSeq.value + 1
    barSeq.value = seq
    loadingBarStatus.value = 'loading'
    loadingBarProgress.value = 18
    loadingBarActive.value = true
    if (typeof setTimeout === 'function') {
      setTimeout(() => {
        if (barSeq.value === seq && loadingBarActive.value && loadingBarStatus.value === 'loading') {
          loadingBarProgress.value = 62
        }
      }, 180)
      setTimeout(() => {
        if (barSeq.value === seq && loadingBarActive.value && loadingBarStatus.value === 'loading') {
          loadingBarProgress.value = 84
        }
      }, 520)
    }
  }

  function finish() {
    const seq = barSeq.value + 1
    barSeq.value = seq
    loadingBarStatus.value = 'finish'
    loadingBarProgress.value = 100
    loadingBarActive.value = true
    if (typeof setTimeout === 'function') {
      setTimeout(() => {
        if (barSeq.value === seq) {
          loadingBarActive.value = false
          loadingBarProgress.value = 0
        }
      }, 280)
    }
  }

  function error() {
    const seq = barSeq.value + 1
    barSeq.value = seq
    loadingBarStatus.value = 'error'
    loadingBarProgress.value = 100
    loadingBarActive.value = true
    if (typeof setTimeout === 'function') {
      setTimeout(() => {
        if (barSeq.value === seq) {
          loadingBarActive.value = false
          loadingBarProgress.value = 0
        }
      }, 360)
    }
  }

  onUnmounted(() => {
    barSeq.value = barSeq.value + 1
    loadingBarActive.value = false
  })

  return {
    loadingBarActive,
    loadingBarStatus,
    loadingBarProgress,
    start,
    finish,
    error
  }
}
