<template fmp-mode="native" fmp-host-style="display: flex; flex-shrink: 0;">
  <view
    class="fmp-ui-layout-sider"
    :class="{
      'fmp-ui-layout-sider--bordered': props.bordered,
      'fmp-ui-layout-sider--inverted': props.inverted,
      'fmp-ui-layout-sider--collapsed': collapsed
    }"
    :style="siderStyle"
  >
    <view
      class="fmp-ui-layout-sider__inner"
      :class="{ 'fmp-ui-layout-sider__inner--hidden': collapsed && !props.showCollapsedContent }"
    >
      <slot />
    </view>

    <view
      v-if="props.showTrigger"
      class="fmp-ui-layout-sider__trigger"
      :class="{ 'fmp-ui-layout-sider__trigger--collapsed': collapsed }"
      hover-class="fmp-ui-layout-sider__trigger--pressed"
      :hover-stay-time="120"
      @tap="toggleCollapse"
    >
      <text class="fmp-ui-layout-sider__arrow">‹</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { LayoutSiderProps } from './types'

defineOptions({ name: 'NLayoutSider' })

const props = withDefaults(defineProps<LayoutSiderProps>(), {
  width: 168,
  collapsedWidth: 48,
  bordered: true,
  inverted: false,
  showTrigger: true,
  showCollapsedContent: true
})

const collapsed = defineModel<boolean>('collapsed', { default: false })
const emit = defineEmits<{
  collapseChange: [isCollapsed: boolean]
}>()

const siderStyle = computed(() => {
  const fullW = Math.max(64, Math.floor(Number(props.width) || 168))
  const colW = Math.max(0, Math.floor(Number(props.collapsedWidth) || 48))
  const targetW = collapsed.value ? colW : fullW
  return `width: ${targetW}px;`
})

function toggleCollapse() {
  const next = !collapsed.value
  collapsed.value = next
  emit('collapseChange', next)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: flex;
  flex-shrink: 0;
}
.fmp-ui-layout-sider {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background: var(--fmp-ui-surface, #ffffff);
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  transition:
    width 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.3s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-layout-sider--bordered {
  border-right: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-layout-sider--inverted {
  border-right-color: rgba(255, 255, 255, 0.12);
  background: #18181c;
  color: rgba(255, 255, 255, 0.88);
}
.fmp-ui-layout-sider__inner {
  flex: 1;
  overflow: hidden;
  padding: 12px 10px;
  opacity: 1;
  transition: opacity 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-layout-sider__inner--hidden {
  opacity: 0;
}
.fmp-ui-layout-sider__trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  width: 26px;
  height: 26px;
  margin-bottom: 10px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 13px;
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  color: rgb(82, 88, 96);
  transform: rotate(0deg);
  transition: transform 0.28s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-layout-sider__trigger--collapsed {
  transform: rotate(180deg);
}
.fmp-ui-layout-sider__trigger--pressed {
  opacity: 0.82;
}
.fmp-ui-layout-sider__arrow {
  font-size: 15px;
  font-weight: 700;
  line-height: 1;
}
</style>
