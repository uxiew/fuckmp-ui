<template fmp-mode="native">
  <view v-if="shouldMount" class="fmp-ui-tab-pane" :style="paneStyle">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch } from 'vue'
import type { TabsContext } from '../tabs/types'
import type { TabPaneProps } from './types'

defineOptions({ name: 'NTabPane' })

const props = withDefaults(defineProps<TabPaneProps>(), {
  tab: '',
  disabled: false,
  closable: false,
  displayDirective: 'if'
})

const tabs = inject<TabsContext | null>('fmp-ui-tabs', null)
const hasActivated = ref(false)
const registeredName = ref('')

const isActive = computed(() =>
  tabs ? tabs.activeValue.value === props.name : true
)

const shouldMount = computed(() => {
  if (props.displayDirective === 'show') return true
  if (props.displayDirective === 'show:lazy') return hasActivated.value || isActive.value
  return isActive.value
})

const paneStyle = computed(() => {
  if ((props.displayDirective === 'show' || props.displayDirective === 'show:lazy') && !isActive.value) {
    return 'display: none;'
  }
  return ''
})

watch(
  () => Boolean(tabs && tabs.activeValue.value === props.name),
  activeInTabs => {
    if (activeInTabs) hasActivated.value = true
  },
  { immediate: true }
)

function syncPane() {
  if (!tabs || !props.name) return
  if (registeredName.value && registeredName.value !== props.name) {
    tabs.unregisterPane(registeredName.value)
  }
  registeredName.value = props.name
  tabs.registerPane({
    id: props.name,
    name: props.name,
    tab: props.tab || props.name,
    disabled: Boolean(props.disabled),
    closable: Boolean(props.closable)
  })
}

onMounted(() => {
  if (!tabs) hasActivated.value = true
  syncPane()
})

watch(
  () => [Boolean(tabs), props.name, props.tab, props.disabled, props.closable],
  () => {
    syncPane()
  },
  { immediate: true }
)

onUnmounted(() => {
  if (tabs && registeredName.value) {
    tabs.unregisterPane(registeredName.value)
  }
})
</script>

<style scoped>
:host { display: block; width: 100%; }
.fmp-ui-tab-pane {
  box-sizing: border-box;
  width: 100%;
}
</style>
