<template fmp-mode="native">
  <page-container :show="show" :duration="250" position="bottom" :round="true" :overlay="true"
    :close-on-slide-down="props.maskClosable" custom-style="background: transparent;"
    @clickoverlay="onMaskTap" @afterleave="onAfterLeave">
    <view class="fmp-ui-action-sheet" @tap.stop="noop">
      <view v-if="hasHeader" class="fmp-ui-action-sheet__header">
        <text v-if="props.title" class="fmp-ui-action-sheet__title">{{ props.title }}</text>
        <text v-if="props.description" class="fmp-ui-action-sheet__desc">{{ props.description }}</text>
      </view>

      <view class="fmp-ui-action-sheet__list">
        <button v-for="item in normalizedOptions" :key="item.key"
          class="fmp-ui-action-sheet__item"
          :class="[
            'fmp-ui-action-sheet__item--' + item.tone,
            { 'fmp-ui-action-sheet__item--disabled': item.disabled }
          ]"
          :hover-class="item.disabled ? 'none' : 'fmp-ui-action-sheet__item--pressed'"
          :disabled="item.disabled"
          @tap="selectOption(item.key)">
          <text class="fmp-ui-action-sheet__item-label">{{ item.label }}</text>
          <text v-if="item.description" class="fmp-ui-action-sheet__item-sub">{{ item.description }}</text>
        </button>
      </view>

      <view v-if="props.showCancel" class="fmp-ui-action-sheet__footer">
        <view class="fmp-ui-action-sheet__gap" />
        <button class="fmp-ui-action-sheet__cancel" @tap="handleCancel">
          <text>{{ props.cancelText }}</text>
        </button>
      </view>
    </view>
  </page-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ActionSheetKey, ActionSheetOption, ActionSheetProps } from './types'

defineOptions({ name: 'NActionSheet' })

const props = withDefaults(defineProps<ActionSheetProps>(), {
  title: '',
  description: '',
  options: () => [],
  cancelText: '取消',
  showCancel: true,
  closeOnSelect: true,
  maskClosable: true
})

const show = defineModel<boolean>('show', { default: false })
const emit = defineEmits<{
  select: [payload: { key: ActionSheetKey; option: ActionSheetOption }]
  cancel: []
  close: []
}>()

const hasHeader = computed(() => Boolean((props.title && props.title.trim()) || (props.description && props.description.trim())))

const normalizedOptions = computed(() =>
  (props.options ?? []).map(opt => ({
    key: opt.key,
    label: opt.label,
    description: opt.description ?? '',
    tone: opt.type || 'default',
    disabled: Boolean(opt.disabled)
  }))
)

function noop() {}

function onMaskTap() {
  if (!props.maskClosable) return
  show.value = false
  emit('close')
}

function onAfterLeave() {
  emit('close')
}

function selectOption(targetKey: ActionSheetKey) {
  const matched = (props.options ?? []).find(opt => opt.key === targetKey)
  if (!matched || matched.disabled) return
  emit('select', { key: matched.key, option: matched })
  if (props.closeOnSelect) {
    show.value = false
  }
}

function handleCancel() {
  show.value = false
  emit('cancel')
  emit('close')
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-action-sheet {
  box-sizing: border-box;
  width: 100%;
  padding-bottom: 16px;
  border-radius: 14px 14px 0 0;
  overflow: hidden;
  background: var(--fmp-ui-surface, #fff);
}
.fmp-ui-action-sheet__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 16px 12px;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  text-align: center;
}
.fmp-ui-action-sheet__title {
  color: rgb(31, 34, 37);
  font-size: 15px;
  font-weight: 600;
}
.fmp-ui-action-sheet__desc {
  margin-top: 4px;
  color: rgb(118, 124, 130);
  font-size: 12px;
}
.fmp-ui-action-sheet__list {
  display: flex;
  flex-direction: column;
}
.fmp-ui-action-sheet__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 13px 16px;
  border-bottom: 1px solid rgba(239, 239, 245, 0.8);
  border-radius: 0;
  background: var(--fmp-ui-surface, #fff);
  line-height: 1.35;
  transition: background-color 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-action-sheet__item::after { border: 0; }
.fmp-ui-action-sheet__item--pressed { background: rgba(46, 51, 56, 0.06); }
.fmp-ui-action-sheet__item-label {
  color: rgb(31, 34, 37);
  font-size: 15px;
}
.fmp-ui-action-sheet__item--primary .fmp-ui-action-sheet__item-label {
  color: var(--fmp-ui-primary-color, #18a058);
  font-weight: 600;
}
.fmp-ui-action-sheet__item--warning .fmp-ui-action-sheet__item-label {
  color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-action-sheet__item--error .fmp-ui-action-sheet__item-label {
  color: var(--fmp-ui-error-color, #d03050);
  font-weight: 600;
}
.fmp-ui-action-sheet__item--disabled {
  opacity: 0.42;
}
.fmp-ui-action-sheet__item-sub {
  margin-top: 2px;
  color: rgb(142, 148, 156);
  font-size: 12px;
}
.fmp-ui-action-sheet__gap {
  height: 8px;
  background: rgb(244, 245, 248);
}
.fmp-ui-action-sheet__cancel {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 14px 16px 4px;
  background: var(--fmp-ui-surface, #fff);
  color: rgb(51, 54, 57);
  font-size: 15px;
  line-height: 1.3;
}
.fmp-ui-action-sheet__cancel::after { border: 0; }
</style>
