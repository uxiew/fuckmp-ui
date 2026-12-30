<template fmp-mode="native">
  <view v-if="props.inline" class="fmp-ui-dialog fmp-ui-dialog--inline" :class="{ 'fmp-ui-dialog--bordered': props.bordered }">
    <view class="fmp-ui-dialog__head" :class="'fmp-ui-dialog__head--' + (props.iconPlacement || 'left')">
      <view
        v-if="mergedType !== 'default'"
        class="fmp-ui-dialog__badge"
        :class="'fmp-ui-dialog__badge--' + mergedType"
      >
        <text class="fmp-ui-dialog__glyph">{{ statusGlyph }}</text>
      </view>
      <view class="fmp-ui-dialog__title-row">
        <text v-if="props.title" class="fmp-ui-dialog__title">{{ props.title }}</text>
        <slot name="header" />
      </view>
      <button
        v-if="props.closable"
        class="fmp-ui-dialog__close"
        hover-class="fmp-ui-dialog__close--pressed"
        @tap.stop="handleClose"
      >×</button>
    </view>
    <view class="fmp-ui-dialog__body">
      <text v-if="props.content" class="fmp-ui-dialog__content">{{ props.content }}</text>
      <slot />
    </view>
    <view v-if="props.negativeText || props.positiveText" class="fmp-ui-dialog__actions">
      <button
        v-if="props.negativeText"
        class="fmp-ui-dialog__btn fmp-ui-dialog__btn--ghost"
        hover-class="fmp-ui-dialog__btn--pressed"
        @tap.stop="handleNegative"
      >{{ props.negativeText }}</button>
      <button
        v-if="props.positiveText"
        class="fmp-ui-dialog__btn fmp-ui-dialog__btn--primary"
        :class="'fmp-ui-dialog__btn--tone-' + mergedType"
        :disabled="props.loading"
        hover-class="fmp-ui-dialog__btn--pressed"
        @tap.stop="handlePositive"
      >{{ props.positiveText }}</button>
    </view>
    <slot name="action" />
  </view>

  <page-container
    v-else
    :show="show"
    :duration="240"
    position="center"
    round
    :overlay="true"
    :close-on-slide-down="false"
    custom-style="background: transparent;"
    @clickoverlay="onMaskClick"
    @afterleave="onAfterLeave"
  >
    <view class="fmp-ui-dialog-shell" @tap="onMaskClick">
      <view
        class="fmp-ui-dialog fmp-ui-dialog--zoom"
        :class="{ 'fmp-ui-dialog--bordered': props.bordered }"
        @tap.stop="noop"
      >
        <view class="fmp-ui-dialog__head" :class="'fmp-ui-dialog__head--' + (props.iconPlacement || 'left')">
          <view
            v-if="mergedType !== 'default'"
            class="fmp-ui-dialog__badge"
            :class="'fmp-ui-dialog__badge--' + mergedType"
          >
            <text class="fmp-ui-dialog__glyph">{{ statusGlyph }}</text>
          </view>
          <view class="fmp-ui-dialog__title-row">
            <text v-if="props.title" class="fmp-ui-dialog__title">{{ props.title }}</text>
            <slot name="header" />
          </view>
          <button
            v-if="props.closable"
            class="fmp-ui-dialog__close"
            hover-class="fmp-ui-dialog__close--pressed"
            @tap.stop="handleClose"
          >×</button>
        </view>
        <view class="fmp-ui-dialog__body">
          <text v-if="props.content" class="fmp-ui-dialog__content">{{ props.content }}</text>
          <slot />
        </view>
        <view v-if="props.negativeText || props.positiveText" class="fmp-ui-dialog__actions">
          <button
            v-if="props.negativeText"
            class="fmp-ui-dialog__btn fmp-ui-dialog__btn--ghost"
            hover-class="fmp-ui-dialog__btn--pressed"
            @tap.stop="handleNegative"
          >{{ props.negativeText }}</button>
          <button
            v-if="props.positiveText"
            class="fmp-ui-dialog__btn fmp-ui-dialog__btn--primary"
            :class="'fmp-ui-dialog__btn--tone-' + mergedType"
            :disabled="props.loading"
            hover-class="fmp-ui-dialog__btn--pressed"
            @tap.stop="handlePositive"
          >
            <view v-if="props.loading" class="fmp-ui-dialog__spinner">
              <view class="fmp-ui-dialog__spinner-track" />
              <view class="fmp-ui-dialog__spinner-clip">
                <view class="fmp-ui-dialog__spinner-arc" />
              </view>
            </view>
            <text>{{ props.positiveText }}</text>
          </button>
        </view>
        <slot name="action" />
      </view>
    </view>
  </page-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DialogProps, DialogType } from './types'

defineOptions({ name: 'NDialog' })

const props = withDefaults(defineProps<DialogProps>(), {
  type: 'default',
  title: '',
  content: '',
  positiveText: '',
  negativeText: '',
  iconPlacement: 'left',
  closable: true,
  maskClosable: true,
  bordered: false,
  loading: false,
  inline: false
})

const show = defineModel<boolean>('show', { default: false })

const emit = defineEmits<{
  positiveClick: []
  negativeClick: []
  close: []
  maskClick: []
  afterLeave: []
}>()

const mergedType = computed<DialogType>(() => props.type || 'default')

const statusGlyph = computed(() => {
  const cur = mergedType.value
  if (cur === 'success') return '✓'
  if (cur === 'warning') return '!'
  if (cur === 'error') return '×'
  return 'i'
})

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

function noop() {}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-dialog-shell {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  padding: 24px;
}
.fmp-ui-dialog {
  box-sizing: border-box;
  width: 100%;
  max-width: 320px;
  padding: 18px 20px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: var(--fmp-ui-surface, #ffffff);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
}
.fmp-ui-dialog--inline {
  max-width: none;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
}
.fmp-ui-dialog--bordered {
  border-color: var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-dialog--zoom {
  animation: fmp-ui-dialog-zoom 0.22s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
}
.fmp-ui-dialog__head {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 10px;
  margin-bottom: 10px;
}
.fmp-ui-dialog__head--top {
  flex-direction: column;
  align-items: center;
  row-gap: 8px;
  text-align: center;
}
.fmp-ui-dialog__badge {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
}
.fmp-ui-dialog__badge--info { background: var(--fmp-ui-info-color, #2080f0); }
.fmp-ui-dialog__badge--success { background: var(--fmp-ui-primary-color, #18a058); }
.fmp-ui-dialog__badge--warning { background: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-dialog__badge--error { background: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-dialog__glyph {
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  line-height: 24px;
}
.fmp-ui-dialog__title-row {
  flex: 1;
}
.fmp-ui-dialog__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 16px;
  font-weight: 600;
}
.fmp-ui-dialog__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border-radius: 4px;
  background: transparent;
  color: rgb(118, 124, 130);
  font-size: 17px;
  line-height: 1;
}
.fmp-ui-dialog__close::after {
  border: 0;
}
.fmp-ui-dialog__close--pressed {
  background: rgba(46, 51, 56, 0.08);
}
.fmp-ui-dialog__body {
  font-size: 14px;
  line-height: 1.55;
}
.fmp-ui-dialog__content {
  color: rgb(82, 88, 96);
}
.fmp-ui-dialog__actions {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  column-gap: 8px;
  margin-top: 16px;
}
.fmp-ui-dialog__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  column-gap: 6px;
  height: 30px;
  margin: 0;
  padding: 0 14px;
  border-radius: 4px;
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-dialog__btn::after {
  border: 0;
}
.fmp-ui-dialog__btn--ghost {
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  background: #ffffff;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
}
.fmp-ui-dialog__btn--primary {
  background: var(--fmp-ui-primary-color, #18a058);
  color: #ffffff;
}
.fmp-ui-dialog__btn--tone-info { background: var(--fmp-ui-info-color, #2080f0); }
.fmp-ui-dialog__btn--tone-warning { background: var(--fmp-ui-warning-color, #f0a020); }
.fmp-ui-dialog__btn--tone-error { background: var(--fmp-ui-error-color, #d03050); }
.fmp-ui-dialog__btn--pressed {
  opacity: 0.84;
  transform: scale(0.97);
}
.fmp-ui-dialog__spinner {
  position: relative;
  width: 12px;
  height: 12px;
  animation: fmp-ui-dialog-spin 0.8s linear infinite;
}
.fmp-ui-dialog__spinner-track {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 1.5px solid #ffffff;
  border-radius: 50%;
  opacity: 0.25;
}
.fmp-ui-dialog__spinner-clip {
  position: absolute;
  top: 0;
  left: 0;
  width: 6px;
  height: 12px;
  overflow: hidden;
}
.fmp-ui-dialog__spinner-arc {
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border: 1.5px solid #ffffff;
  border-radius: 50%;
}
@keyframes fmp-ui-dialog-zoom {
  0% { opacity: 0; transform: scale(0.9); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes fmp-ui-dialog-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
