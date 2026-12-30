<template fmp-mode="native">
  <view class="fmp-ui-tabs" :class="[
    'fmp-ui-tabs--' + mergedType,
    'fmp-ui-tabs--' + mergedSize
  ]">
    <view ref="nav" class="fmp-ui-tabs__nav" :style="navStyle">
      <view v-if="slots.prefix" class="fmp-ui-tabs__prefix"><slot name="prefix" /></view>
      <view v-if="trackReady && mergedType === 'segment'" class="fmp-ui-tabs__capsule" :style="trackStyle" />
      <view v-for="item in mergedTabs" :key="item.name" ref="tabs" class="fmp-ui-tabs__tab"
        :class="{
          'fmp-ui-tabs__tab--active': value === item.name,
          'fmp-ui-tabs__tab--disabled': !!item.disabled,
          'fmp-ui-tabs__tab--segment-fallback': !trackReady && mergedType === 'segment' && value === item.name
        }"
        @tap="select(item.name)">
        <text class="fmp-ui-tabs__label">{{ item.tab }}</text>
        <view v-if="item.closable && mergedType === 'card'" class="fmp-ui-tabs__close"
          hover-class="fmp-ui-tabs__close--pressed" @tap.stop="closeTab(item.name)">
          <text class="fmp-ui-tabs__close-text">×</text>
        </view>
        <view v-if="!trackReady && (mergedType === 'line' || mergedType === 'bar') && value === item.name"
          class="fmp-ui-tabs__bar" />
      </view>
      <view v-if="props.addable && mergedType === 'card'" class="fmp-ui-tabs__tab fmp-ui-tabs__add"
        hover-class="fmp-ui-tabs__close--pressed" @tap="addTab">
        <text class="fmp-ui-tabs__add-text">＋</text>
      </view>
      <view v-if="slots.suffix" class="fmp-ui-tabs__suffix"><slot name="suffix" /></view>
      <view v-if="trackReady && (mergedType === 'line' || mergedType === 'bar')"
        class="fmp-ui-tabs__bar-track" :style="trackStyle" />
    </view>
    <view class="fmp-ui-tabs__pane" :class="{
      'fmp-ui-tabs__pane--anim-a': props.animated && panePhase === 1,
      'fmp-ui-tabs__pane--anim-b': props.animated && panePhase === 2
    }">
      <slot />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, provide, ref, toRef, useSlots, useTemplateRef, watch } from 'vue'
import type { RegisteredTabPane, TabsProps, TabsSize, TabsType } from './types'

interface NativeNodeQuery {
  boundingClientRect: (cb: (rect: { left?: number; width?: number } | null) => void) => {
    exec: () => void
  }
}

interface NativeElementHandle {
  query?: () => NativeNodeQuery | undefined
}

defineOptions({ name: 'NTabs' })

const props = withDefaults(defineProps<TabsProps>(), {
  options: () => [],
  defaultValue: '',
  type: 'line',
  size: 'medium',
  animated: true,
  closable: false,
  addable: false
})
const value = defineModel<string>('value', { default: '' })
const emit = defineEmits<{
  change: [name: string]
  close: [name: string]
  add: []
}>()
const slots = useSlots()

const navRef = useTemplateRef<NativeElementHandle>('nav')
const tabRefs = useTemplateRef<NativeElementHandle[]>('tabs')

const registeredPanes = ref<RegisteredTabPane[]>([])
const trackLeft = ref(0)
const trackWidth = ref(0)
const trackReady = ref(false)
const panePhase = ref(0)

const mergedType = computed<TabsType>(() => props.type || 'line')
const mergedSize = computed<TabsSize>(() => props.size || 'medium')

const mergedTabs = computed(() => {
  if (registeredPanes.value.length > 0) {
    return registeredPanes.value.map(pane => ({
      name: pane.name,
      tab: pane.tab || pane.name,
      disabled: Boolean(pane.disabled),
      closable: Boolean(pane.closable || props.closable)
    }))
  }
  return (props.options ?? []).map(opt => ({
    name: opt.name,
    tab: opt.tab,
    disabled: Boolean(opt.disabled),
    closable: Boolean(opt.closable || props.closable)
  }))
})

const navStyle = computed(() =>
  props.justifyContent && mergedType.value !== 'segment'
    ? 'justify-content: ' + props.justifyContent + ';'
    : ''
)

const trackStyle = computed(() =>
  `width: ${trackWidth.value}px; transform: translateX(${trackLeft.value}px);`
)

function registerPane(pane: RegisteredTabPane) {
  const next = registeredPanes.value.slice()
  const idx = next.findIndex(item => item.id === pane.id)
  if (idx >= 0) next.splice(idx, 1, pane)
  else next.push(pane)
  registeredPanes.value = next
  if (!value.value) {
    value.value = props.defaultValue || next[0]?.name || ''
  }
}

function updatePane(pane: RegisteredTabPane) {
  const next = registeredPanes.value.slice()
  const idx = next.findIndex(item => item.id === pane.id)
  if (idx >= 0) {
    next.splice(idx, 1, pane)
    registeredPanes.value = next
  }
}

function unregisterPane(id: string) {
  registeredPanes.value = registeredPanes.value.filter(item => item.id !== id)
}

function measureActiveTrack() {
  const list = mergedTabs.value
  const idx = list.findIndex(item => item.name === value.value)
  if (idx < 0) return
  const navHandle = navRef.value
  const tabList = tabRefs.value
  const tabHandle = Array.isArray(tabList) ? tabList[idx] : undefined
  if (!navHandle || typeof navHandle.query !== 'function' || !tabHandle || typeof tabHandle.query !== 'function') {
    return
  }
  const navQuery = navHandle.query()
  const tabQuery = tabHandle.query()
  if (!navQuery || !tabQuery) return
  navQuery
    .boundingClientRect(navRect => {
      if (!navRect || typeof navRect.left !== 'number') return
      const navLeft = navRect.left
      tabQuery
        .boundingClientRect(tabRect => {
          if (!tabRect || typeof tabRect.left !== 'number' || typeof tabRect.width !== 'number' || tabRect.width <= 0) {
            return
          }
          trackLeft.value = Math.max(0, Math.round((tabRect.left - navLeft) * 10) / 10)
          trackWidth.value = Math.round(tabRect.width * 10) / 10
          trackReady.value = true
        })
        .exec()
    })
    .exec()
}

watch(
  () => props.defaultValue,
  nextDefault => {
    if (!value.value && nextDefault) {
      value.value = nextDefault
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (!value.value && mergedTabs.value.length > 0) {
    value.value = props.defaultValue || mergedTabs.value[0]!.name
  }
  measureActiveTrack()
})

watch(
  () => [value.value, props.type, props.size, mergedTabs.value.length],
  () => {
    nextTick(() => {
      measureActiveTrack()
    })
  }
)

function select(name: string) {
  const matched = mergedTabs.value.find(item => item.name === name)
  if (matched?.disabled) return
  if (value.value === name) return
  value.value = name
  if (props.animated) {
    panePhase.value = panePhase.value === 1 ? 2 : 1
  }
  emit('change', name)
}

function closeTab(name: string) {
  emit('close', name)
}

function addTab() {
  emit('add')
}

provide('fmp-ui-tabs', {
  activeValue: value,
  animated: toRef(props, 'animated', true),
  panePhase,
  registerPane,
  updatePane,
  unregisterPane
})
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-tabs { width: 100%; color: var(--fmp-ui-text-color, rgb(51, 54, 57)); }
.fmp-ui-tabs__nav {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  column-gap: 28px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-tabs--small .fmp-ui-tabs__nav { column-gap: 20px; }
.fmp-ui-tabs--large .fmp-ui-tabs__nav { column-gap: 36px; }
.fmp-ui-tabs__prefix { margin-right: 4px; font-size: 13px; }
.fmp-ui-tabs__suffix { margin-left: auto; font-size: 13px; }

.fmp-ui-tabs__tab {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  column-gap: 6px;
  box-sizing: border-box;
  padding: 10px 0;
  transition:
    background-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    border-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tabs--small .fmp-ui-tabs__tab { padding: 7px 0; }
.fmp-ui-tabs--large .fmp-ui-tabs__tab { padding: 12px 0; }

.fmp-ui-tabs__label {
  font-size: 14px;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  transition: color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-tabs--small .fmp-ui-tabs__label { font-size: 13px; }
.fmp-ui-tabs--large .fmp-ui-tabs__label { font-size: 16px; }

.fmp-ui-tabs__tab--active .fmp-ui-tabs__label {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 500;
}
.fmp-ui-tabs__tab--disabled { opacity: 0.4; }

.fmp-ui-tabs__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 3px;
  color: rgb(118, 124, 130);
}
.fmp-ui-tabs__close--pressed { background: rgba(46, 51, 56, 0.08); }
.fmp-ui-tabs__close-text { font-size: 13px; line-height: 1; }
.fmp-ui-tabs__add { padding: 8px 12px; }
.fmp-ui-tabs__add-text { font-size: 14px; color: rgb(118, 124, 130); line-height: 1; }

.fmp-ui-tabs__bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 1px;
  background: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-tabs__bar-track {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  border-radius: 1px;
  background: var(--fmp-ui-primary-color, #18a058);
  transition:
    transform 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    width 0.25s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}

.fmp-ui-tabs--segment .fmp-ui-tabs__nav {
  column-gap: 0;
  padding: 3px;
  border-bottom: 0;
  border-radius: var(--fmp-ui-radius, 3px);
  background: rgb(247, 247, 250);
}
.fmp-ui-tabs--segment .fmp-ui-tabs__tab {
  flex: 1;
  padding: 6px 10px;
  border-radius: 2px;
}
.fmp-ui-tabs--segment .fmp-ui-tabs__tab--active .fmp-ui-tabs__label {
  color: rgb(31, 34, 37);
  font-weight: 500;
}
.fmp-ui-tabs__tab--segment-fallback {
  background: #fff;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.08);
}
.fmp-ui-tabs__capsule {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 0;
  z-index: 0;
  border-radius: 2px;
  background: #fff;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.08);
  transition:
    transform 0.28s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    width 0.28s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}

.fmp-ui-tabs--card .fmp-ui-tabs__nav {
  column-gap: 4px;
}
.fmp-ui-tabs--card .fmp-ui-tabs__tab {
  padding: 8px 14px;
  margin-bottom: -1px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: 3px 3px 0 0;
  background: rgb(250, 250, 252);
}
.fmp-ui-tabs--card .fmp-ui-tabs__tab--active {
  background: var(--fmp-ui-surface, #fff);
  border-bottom-color: var(--fmp-ui-surface, #fff);
}

.fmp-ui-tabs__pane { padding: 12px 0 0; }
.fmp-ui-tabs__pane--anim-a {
  animation: fmp-ui-tabs-pane-a 0.22s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
.fmp-ui-tabs__pane--anim-b {
  animation: fmp-ui-tabs-pane-b 0.22s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
@keyframes fmp-ui-tabs-pane-a {
  from { opacity: 0.35; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fmp-ui-tabs-pane-b {
  from { opacity: 0.35; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
