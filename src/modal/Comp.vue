<template fmp-mode="native">
  <page-container :show="show" :duration="240" :position="props.position" :round="props.round" :overlay="true"
    :close-on-slide-down="false" custom-style="background: transparent;"
    @clickoverlay="onMaskClick" @afterleave="onAfterLeave">
    <view class="fmp-ui-modal-shell" :class="'fmp-ui-modal-shell--' + props.position" @tap="onMaskClick">
      <view class="fmp-ui-modal" :class="[
        'fmp-ui-modal--' + props.preset,
        'fmp-ui-modal--' + mergedType,
        {
          'fmp-ui-modal--bordered': props.bordered,
          'fmp-ui-modal--zoom': props.position === 'center' && show
        }
      ]" @tap.stop="noop">
        <view v-if="hasHeader" class="fmp-ui-modal__header">
          <view class="fmp-ui-modal__title-wrap">
            <view v-if="mergedType !== 'default'" class="fmp-ui-modal__badge" :class="'fmp-ui-modal__badge--' + mergedType">
              <text class="fmp-ui-modal__badge-glyph">{{ statusGlyph }}</text>
            </view>
            <text v-if="props.title" class="fmp-ui-modal__title">{{ props.title }}</text>
            <slot v-else name="header" />
          </view>
          <button v-if="props.closable" class="fmp-ui-modal__close" hover-class="fmp-ui-modal__close--pressed"
            aria-label="关闭弹窗" @tap.stop="handleClose">
            <text class="fmp-ui-modal__close-icon">×</text>
          </button>
        </view>
        <view class="fmp-ui-modal__body">
          <text v-if="props.content" class="fmp-ui-modal__content">{{ props.content }}</text>
          <slot />
        </view>
        <view v-if="hasFooter" class="fmp-ui-modal__footer">
          <slot name="footer" />
          <slot name="action" />
          <view v-if="props.negativeText || props.positiveText" class="fmp-ui-modal__actions">
            <button v-if="props.negativeText" class="fmp-ui-modal__btn fmp-ui-modal__btn--ghost"
              hover-class="fmp-ui-modal__btn--pressed" @tap.stop="handleNegative">
              {{ props.negativeText }}
            </button>
            <button v-if="props.positiveText" class="fmp-ui-modal__btn fmp-ui-modal__btn--primary"
              :class="[
                'fmp-ui-modal__btn--tone-' + mergedType,
                { 'fmp-ui-modal__btn--loading': props.loading }
              ]"
              :hover-class="props.loading ? 'none' : 'fmp-ui-modal__btn--pressed'"
              :disabled="props.loading"
              @tap.stop="handlePositive">
              <view v-if="props.loading" class="fmp-ui-modal__spinner">
                <view class="fmp-ui-modal__spinner-track" />
                <view class="fmp-ui-modal__spinner-clip">
                  <view class="fmp-ui-modal__spinner-arc" />
                </view>
              </view>
              <text>{{ props.positiveText }}</text>
            </button>
          </view>
        </view>
      </view>
    </view>
  </page-container>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { ModalProps, ModalType } from './types'

defineOptions({ name: 'NModal' })

const props = withDefaults(defineProps<ModalProps>(), {
  preset: 'dialog',
  type: 'default',
  title: '',
  content: '',
  closable: true,
  maskClosable: true,
  bordered: false,
  loading: false,
  positiveText: '',
  negativeText: '',
  position: 'center',
  round: true
})

const show = defineModel<boolean>('show', { default: false })
const slots = useSlots()

const emit = defineEmits<{
  positiveClick: []
  negativeClick: []
  close: []
  maskClick: []
  afterLeave: []
}>()

const mergedType = computed<ModalType>(() => props.type || 'default')
const hasHeader = computed(() =>
  Boolean(props.title || props.closable || mergedType.value !== 'default' || slots.header)
)
const hasFooter = computed(() =>
  Boolean(props.negativeText || props.positiveText || slots.footer || slots.action)
)

const statusGlyph = computed(() => {
  const current = mergedType.value
  if (current === 'success') return '✓'
  if (current === 'warning') return '!'
  if (current === 'error') return '×'
  return 'i'
})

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
  if (props.loading) return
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
  border: 1px solid transparent;
  border-radius: var(--fmp-ui-modal-radius, 8px);
  background: var(--fmp-ui-surface, #fff);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
}
.fmp-ui-modal--bordered {
  border-color: var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-modal--zoom {
  animation: fmp-ui-modal-zoom-in 0.24s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
@keyframes fmp-ui-modal-zoom-in {
  0% { opacity: 0; transform: scale(0.9); }
  100% { opacity: 1; transform: scale(1); }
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
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 8px;
  flex: 1;
}
.fmp-ui-modal__badge {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
.fmp-ui-modal__badge--info { background: var(--fmp-ui-info-color, #2080f0); }
.fmp-ui-modal__badge--success { background: var(--fmp-ui-success-color, #18a058); }
.fmp-ui-modal__badge--warning { background: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-modal__badge--error { background: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-modal__badge-glyph {
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 22px;
}
.fmp-ui-modal__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
}
.fmp-ui-modal__close {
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
.fmp-ui-modal__close::after { border: 0; }
.fmp-ui-modal__close--pressed { background: rgba(46, 51, 56, 0.08); }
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
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  column-gap: 6px;
  height: 30px;
  margin: 0;
  padding: 0 14px;
  border-radius: var(--fmp-ui-radius, 3px);
  font-size: 13px;
  line-height: 1;
  transition:
    opacity 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    transform 0.14s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-modal__btn::after { border: 0; }
.fmp-ui-modal__btn--pressed { opacity: 0.84; transform: scale(0.97); }
.fmp-ui-modal__btn--loading { opacity: 0.6; }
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
.fmp-ui-modal__btn--tone-info {
  border-color: var(--fmp-ui-info-color, #2080f0);
  background: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-modal__btn--tone-warning {
  border-color: var(--fmp-ui-warning-color, #f0a020);
  background: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-modal__btn--tone-error {
  border-color: var(--fmp-ui-error-color, #d03050);
  background: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-modal__spinner {
  position: relative;
  width: 12px;
  height: 12px;
  animation: fmp-ui-modal-spin 0.8s linear infinite;
}
.fmp-ui-modal__spinner-track {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 1.5px solid #fff;
  border-radius: 50%;
  opacity: 0.25;
}
.fmp-ui-modal__spinner-clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 6px;
  height: 12px;
  overflow: hidden;
}
.fmp-ui-modal__spinner-arc {
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 1.5px solid #fff;
  border-radius: 50%;
}
@keyframes fmp-ui-modal-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
