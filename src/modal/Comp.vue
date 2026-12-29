<template fmp-mode="native">
  <page-container :show="show" :position="props.position" :round="props.round" :overlay="true"
    :close-on-slide-down="false" custom-style="background: transparent;"
    @clickoverlay="onMaskClick" @afterleave="onAfterLeave">
    <view class="fmp-ui-modal-shell" :class="'fmp-ui-modal-shell--' + props.position" @tap="onMaskClick">
      <view class="fmp-ui-modal" :class="'fmp-ui-modal--' + props.preset" @tap.stop="noop">
        <view class="fmp-ui-modal__header">
          <view class="fmp-ui-modal__title-wrap">
            <text v-if="props.title" class="fmp-ui-modal__title">{{ props.title }}</text>
            <slot v-else name="header" />
          </view>
          <button v-if="props.closable" class="fmp-ui-modal__close" aria-label="关闭弹窗" @tap.stop="handleClose">
            <text class="fmp-ui-modal__close-icon">×</text>
          </button>
        </view>
        <view class="fmp-ui-modal__body">
          <text v-if="props.content" class="fmp-ui-modal__content">{{ props.content }}</text>
          <slot />
        </view>
        <view class="fmp-ui-modal__footer">
          <slot name="footer" />
          <slot name="action" />
          <view v-if="props.negativeText || props.positiveText" class="fmp-ui-modal__actions">
            <button v-if="props.negativeText" class="fmp-ui-modal__btn fmp-ui-modal__btn--ghost" @tap.stop="handleNegative">
              {{ props.negativeText }}
            </button>
            <button v-if="props.positiveText" class="fmp-ui-modal__btn fmp-ui-modal__btn--primary" @tap.stop="handlePositive">
              {{ props.positiveText }}
            </button>
          </view>
        </view>
      </view>
    </view>
  </page-container>
</template>

<script setup lang="ts">
import type { ModalProps } from './types'

defineOptions({ name: 'NModal' })

const props = withDefaults(defineProps<ModalProps>(), {
  preset: 'dialog',
  title: '',
  content: '',
  closable: true,
  maskClosable: true,
  positiveText: '',
  negativeText: '',
  position: 'center',
  round: true
})

const show = defineModel<boolean>('show', { default: false })

const emit = defineEmits<{
  positiveClick: []
  negativeClick: []
  close: []
  maskClick: []
  afterLeave: []
}>()

function noop() {}

function handleClose() {
  show.value = false
  emit('close')
}

function onMaskClick() {
  emit('maskClick')
  if (props.maskClosable) {
    show.value = false
  }
}

function handlePositive() {
  emit('positiveClick')
  show.value = false
}

function handleNegative() {
  emit('negativeClick')
  show.value = false
}

function onAfterLeave() {
  emit('afterLeave')
}
</script>

<style scoped fmp-css-vars="preserve">
.fmp-ui-modal-shell {
  display: flex;
  box-sizing: border-box;
  width: 100%;
  padding: 24px;
}
.fmp-ui-modal-shell--center {
  align-items: center;
  justify-content: center;
}
.fmp-ui-modal-shell--bottom {
  align-items: flex-end;
  justify-content: center;
  padding: 0;
}
.fmp-ui-modal-shell--top {
  align-items: flex-start;
  justify-content: center;
  padding: 0;
}
.fmp-ui-modal-shell--right {
  align-items: stretch;
  justify-content: flex-end;
  padding: 0;
}
.fmp-ui-modal {
  box-sizing: border-box;
  width: 100%;
  max-width: 320px;
  padding: 16px 20px;
  border-radius: var(--fmp-ui-modal-radius, 8px);
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
}
.fmp-ui-modal-shell--bottom .fmp-ui-modal,
.fmp-ui-modal-shell--top .fmp-ui-modal {
  max-width: none;
  border-radius: 12px 12px 0 0;
}
.fmp-ui-modal--card {
  max-width: 340px;
  padding: 18px 20px;
}
.fmp-ui-modal__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.fmp-ui-modal__title-wrap {
  flex: 1;
}
.fmp-ui-modal__title {
  font-size: 16px;
  font-weight: 600;
  color: rgb(31, 34, 37);
}
.fmp-ui-modal__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  background: transparent;
  color: rgb(118, 124, 130);
}
.fmp-ui-modal__close::after { border: 0; }
.fmp-ui-modal__close-icon {
  font-size: 18px;
  line-height: 1;
}
.fmp-ui-modal__body {
  font-size: 14px;
  line-height: 1.6;
}
.fmp-ui-modal__content {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-modal__footer {
  margin-top: 16px;
}
.fmp-ui-modal__actions {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  column-gap: 8px;
}
.fmp-ui-modal__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  margin: 0;
  padding: 0 14px;
  border-radius: var(--fmp-ui-radius, 3px);
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-modal__btn::after { border: 0; }
.fmp-ui-modal__btn--ghost {
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  background: transparent;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-modal__btn--primary {
  border: 1px solid var(--fmp-ui-primary-color, #18a058);
  background: var(--fmp-ui-primary-color, #18a058);
  color: #fff;
}
</style>
