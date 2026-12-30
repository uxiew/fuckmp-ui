<template fmp-mode="native">
  <page-container :show="show" :duration="260" :position="containerPosition" :round="props.round" :overlay="props.showMask"
    :close-on-slide-down="false" custom-style="background: transparent;"
    @clickoverlay="onMaskTap" @afterleave="onAfterLeave">
    <view class="fmp-ui-drawer-shell" :class="'fmp-ui-drawer-shell--' + props.placement" @tap="onMaskTap">
      <view class="fmp-ui-drawer" :class="'fmp-ui-drawer--' + props.placement" :style="panelStyle" @tap.stop="noop">
        <template v-if="hasBuiltinChrome">
          <view v-if="hasOwnHeader" class="fmp-ui-drawer__header">
            <view class="fmp-ui-drawer__title-wrap">
              <text v-if="props.title" class="fmp-ui-drawer__title">{{ props.title }}</text>
              <slot v-else name="header" />
            </view>
            <button v-if="props.closable" class="fmp-ui-drawer__close" hover-class="fmp-ui-drawer__close--pressed"
              aria-label="关闭抽屉" @tap.stop="closeDrawer">
              <text class="fmp-ui-drawer__close-icon">×</text>
            </button>
          </view>
          <scroll-view scroll-y class="fmp-ui-drawer__body">
            <slot />
          </scroll-view>
          <view v-if="slots.footer" class="fmp-ui-drawer__footer">
            <slot name="footer" />
          </view>
        </template>
        <view v-else class="fmp-ui-drawer__raw">
          <slot />
        </view>
      </view>
    </view>
  </page-container>
</template>

<script setup lang="ts">
import { computed, provide, useSlots } from 'vue'
import type { DrawerContext, DrawerProps } from './types'

defineOptions({ name: 'NDrawer' })

const props = withDefaults(defineProps<DrawerProps>(), {
  placement: 'right',
  title: '',
  width: 0,
  defaultWidth: 280,
  height: 0,
  defaultHeight: 280,
  closable: true,
  maskClosable: true,
  showMask: true,
  round: false
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{ close: []; maskClick: []; afterLeave: [] }>()
const slots = useSlots()

const hasOwnHeader = computed(() => Boolean(props.title || slots.header))
const hasBuiltinChrome = computed(() => Boolean(props.title || slots.header || slots.footer))

const containerPosition = computed(() =>
  props.placement === 'left' ? 'center' : props.placement
)

const panelStyle = computed(() => {
  if (props.placement === 'left' || props.placement === 'right') {
    const rawW = props.width !== 0 && props.width !== '' ? props.width : props.defaultWidth
    const w = typeof rawW === 'number' ? rawW + 'px' : rawW
    return 'width: ' + w + '; height: 100vh;'
  }
  const rawH = props.height !== 0 && props.height !== '' ? props.height : props.defaultHeight
  const h = typeof rawH === 'number' ? rawH + 'px' : rawH
  return 'width: 100%; height: ' + h + ';'
})

function noop() {}

function closeDrawer() {
  show.value = false
  emit('close')
}

function onMaskTap() {
  emit('maskClick')
  if (props.maskClosable) {
    show.value = false
  }
}

function onAfterLeave() {
  emit('afterLeave')
}

provide<DrawerContext>('fmp-ui-drawer', {
  closeDrawer
})
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-drawer-shell {
  display: flex;
  box-sizing: border-box;
  width: 100%;
}
.fmp-ui-drawer-shell--right {
  min-height: 100vh;
  justify-content: flex-end;
  align-items: stretch;
}
.fmp-ui-drawer-shell--left {
  min-height: 100vh;
  justify-content: flex-start;
  align-items: stretch;
}
.fmp-ui-drawer-shell--bottom {
  justify-content: center;
  align-items: flex-end;
}
.fmp-ui-drawer-shell--top {
  justify-content: center;
  align-items: flex-start;
}
.fmp-ui-drawer {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.16);
}
.fmp-ui-drawer--bottom {
  border-radius: 14px 14px 0 0;
}
.fmp-ui-drawer--top {
  border-radius: 0 0 14px 14px;
}
.fmp-ui-drawer--left {
  animation: fmp-ui-drawer-left-in 0.25s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
@keyframes fmp-ui-drawer-left-in {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}
.fmp-ui-drawer__raw {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  height: 100%;
  min-height: 0;
}
.fmp-ui-drawer__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-drawer__title-wrap {
  flex: 1;
}
.fmp-ui-drawer__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-drawer__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border-radius: 3px;
  background: transparent;
  color: rgb(118, 124, 130);
  transition: background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-drawer__close::after { border: 0; }
.fmp-ui-drawer__close--pressed { background: rgba(46, 51, 56, 0.08); }
.fmp-ui-drawer__close-icon {
  font-size: 18px;
  line-height: 1;
}
.fmp-ui-drawer__body {
  flex: 1;
  box-sizing: border-box;
  padding: 16px;
  font-size: 14px;
  line-height: 1.6;
}
.fmp-ui-drawer__footer {
  padding: 12px 16px 16px;
  border-top: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
</style>
