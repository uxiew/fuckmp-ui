<template fmp-mode="native">
  <view class="fmp-ui-color-picker">
    <view
      class="fmp-ui-color-picker__trigger"
      :class="[
        'fmp-ui-color-picker__trigger--' + (props.size || 'medium'),
        { 'fmp-ui-color-picker__trigger--disabled': props.disabled }
      ]"
      hover-class="fmp-ui-color-picker__trigger--pressed"
      @tap="openSheet"
    >
      <view class="fmp-ui-color-picker__preview" :style="previewStyle" />
      <text class="fmp-ui-color-picker__code">{{ value }}</text>
    </view>

    <page-container
      :show="show"
      :duration="240"
      position="bottom"
      round
      :overlay="true"
      @clickoverlay="closeSheet"
    >
      <view class="fmp-ui-color-picker__sheet">
        <view class="fmp-ui-color-picker__head">
          <text class="fmp-ui-color-picker__title">{{ props.title }}</text>
          <button class="fmp-ui-color-picker__done" hover-class="fmp-ui-color-picker__done--pressed" @tap="confirmSheet">确定</button>
        </view>

        <view class="fmp-ui-color-picker__banner" :style="previewStyle">
          <text class="fmp-ui-color-picker__banner-text">{{ value }}</text>
        </view>

        <view class="fmp-ui-color-picker__swatches">
          <view
            v-for="sw in swatchRows"
            :key="sw.swKey"
            class="fmp-ui-color-picker__swatch"
            :class="{ 'fmp-ui-color-picker__swatch--active': sw.active }"
            :style="sw.style"
            @tap="pickSwatch(sw.hex)"
          />
        </view>

        <view class="fmp-ui-color-picker__channels">
          <view class="fmp-ui-color-picker__channel">
            <text class="fmp-ui-color-picker__ch-label">R {{ chR }}</text>
            <slider class="fmp-ui-color-picker__slider" :min="0" :max="255" :value="chR" activeColor="#d03050" :block-size="18" @changing="onRChange" @change="onRChange" />
          </view>
          <view class="fmp-ui-color-picker__channel">
            <text class="fmp-ui-color-picker__ch-label">G {{ chG }}</text>
            <slider class="fmp-ui-color-picker__slider" :min="0" :max="255" :value="chG" activeColor="#18a058" :block-size="18" @changing="onGChange" @change="onGChange" />
          </view>
          <view class="fmp-ui-color-picker__channel">
            <text class="fmp-ui-color-picker__ch-label">B {{ chB }}</text>
            <slider class="fmp-ui-color-picker__slider" :min="0" :max="255" :value="chB" activeColor="#2080f0" :block-size="18" @changing="onBChange" @change="onBChange" />
          </view>
          <view v-if="props.showAlpha" class="fmp-ui-color-picker__channel">
            <text class="fmp-ui-color-picker__ch-label">A {{ chA }}%</text>
            <slider class="fmp-ui-color-picker__slider" :min="0" :max="100" :value="chA" activeColor="#6b7280" :block-size="18" @changing="onAChange" @change="onAChange" />
          </view>
        </view>
      </view>
    </page-container>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ColorPickerProps } from './types'

interface SwatchRowView {
  swKey: string
  hex: string
  active: boolean
  style: string
}

defineOptions({ name: 'NColorPicker' })

const DEFAULT_SWATCHES = [
  '#18A058', '#2080F0', '#F0A020', '#D03050', '#7C3AED',
  '#0D9488', '#EC4899', '#EA580C', '#333639', '#64748B'
]

const props = withDefaults(defineProps<ColorPickerProps>(), {
  swatches: () => [
    '#18A058', '#2080F0', '#F0A020', '#D03050', '#7C3AED',
    '#0D9488', '#EC4899', '#EA580C', '#333639', '#64748B'
  ],
  showAlpha: false,
  size: 'medium',
  disabled: false,
  title: '选择颜色'
})

const value = defineModel<string>('value', { default: '#18A058' })
const show = defineModel<boolean>('show', { default: false })

const emit = defineEmits<{
  change: [color: string]
  complete: [color: string]
  updateShow: [visible: boolean]
}>()

const chR = ref(24)
const chG = ref(160)
const chB = ref(88)
const chA = ref(100)
const swatchRows = ref<SwatchRowView[]>([])

const previewStyle = computed(() => `background: ${value.value || '#18A058'};`)

function toHex2(n: number): string {
  const clamped = n < 0 ? 0 : n > 255 ? 255 : Math.round(n)
  const hex = clamped.toString(16).toUpperCase()
  return hex.length < 2 ? `0${hex}` : hex
}

function parseColor(raw: string): { r: number; g: number; b: number; a: number } {
  const clean = (raw || '').trim()
  if (clean.startsWith('#')) {
    const body = clean.slice(1)
    if (body.length === 3) {
      const r = parseInt(body.charAt(0) + body.charAt(0), 16)
      const g = parseInt(body.charAt(1) + body.charAt(1), 16)
      const b = parseInt(body.charAt(2) + body.charAt(2), 16)
      if (r === r && g === g && b === b) return { r, g, b, a: 100 }
    } else if (body.length >= 6) {
      const r = parseInt(body.slice(0, 2), 16)
      const g = parseInt(body.slice(2, 4), 16)
      const b = parseInt(body.slice(4, 6), 16)
      const a = body.length >= 8 ? Math.round((parseInt(body.slice(6, 8), 16) / 255) * 100) : 100
      if (r === r && g === g && b === b) return { r, g, b, a: a === a ? a : 100 }
    }
  }
  const rgbaMatch = clean.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/i)
  if (rgbaMatch) {
    const r = Math.min(255, parseInt(rgbaMatch[1] ?? '0', 10))
    const g = Math.min(255, parseInt(rgbaMatch[2] ?? '0', 10))
    const b = Math.min(255, parseInt(rgbaMatch[3] ?? '0', 10))
    const alphaRaw = rgbaMatch[4] !== undefined ? parseFloat(rgbaMatch[4]) : 1
    return { r, g, b, a: Math.max(0, Math.min(100, Math.round(alphaRaw * 100))) }
  }
  return { r: 24, g: 160, b: 88, a: 100 }
}

function formatCurrent(r: number, g: number, b: number, aPct: number): string {
  if (props.showAlpha && aPct < 100) {
    const alphaStr = (aPct / 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
    return `rgba(${r}, ${g}, ${b}, ${alphaStr})`
  }
  return `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`
}

watch(
  () => [value.value, props.swatches],
  () => {
    const parsed = parseColor(value.value || '#18A058')
    chR.value = parsed.r
    chG.value = parsed.g
    chB.value = parsed.b
    chA.value = parsed.a

    const list = Array.isArray(props.swatches) && props.swatches.length > 0 ? props.swatches : DEFAULT_SWATCHES
    const upperCur = (value.value || '').toUpperCase()
    swatchRows.value = list.map((hex, i) => ({
      swKey: `sw-${i}`,
      hex,
      active: hex.toUpperCase() === upperCur,
      style: `background: ${hex};`
    }))
  },
  { immediate: true }
)

function applyChannels(r: number, g: number, b: number, a: number) {
  chR.value = r
  chG.value = g
  chB.value = b
  chA.value = a
  const next = formatCurrent(r, g, b, a)
  value.value = next
  emit('change', next)
}

function pickSwatch(hex: string) {
  value.value = hex
  emit('change', hex)
}

function onRChange(event: { detail?: { value?: number } }) {
  applyChannels(Math.round(event?.detail?.value ?? chR.value), chG.value, chB.value, chA.value)
}

function onGChange(event: { detail?: { value?: number } }) {
  applyChannels(chR.value, Math.round(event?.detail?.value ?? chG.value), chB.value, chA.value)
}

function onBChange(event: { detail?: { value?: number } }) {
  applyChannels(chR.value, chG.value, Math.round(event?.detail?.value ?? chB.value), chA.value)
}

function onAChange(event: { detail?: { value?: number } }) {
  applyChannels(chR.value, chG.value, chB.value, Math.round(event?.detail?.value ?? chA.value))
}

function openSheet() {
  if (props.disabled) return
  show.value = true
  emit('updateShow', true)
}

function closeSheet() {
  show.value = false
  emit('updateShow', false)
}

function confirmSheet() {
  emit('complete', value.value || '#18A058')
  closeSheet()
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-color-picker__trigger {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 10px;
  box-sizing: border-box;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-color-picker__trigger--small {
  height: 30px;
}
.fmp-ui-color-picker__trigger--large {
  height: 42px;
}
.fmp-ui-color-picker__trigger--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-color-picker__trigger--disabled {
  opacity: 0.55;
}
.fmp-ui-color-picker__preview {
  width: 20px;
  height: 20px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 3px;
}
.fmp-ui-color-picker__code {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
}
.fmp-ui-color-picker__sheet {
  box-sizing: border-box;
  padding: 14px 16px 24px;
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-color-picker__head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.fmp-ui-color-picker__title {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 15px;
  font-weight: 600;
}
.fmp-ui-color-picker__done {
  height: 28px;
  margin: 0;
  padding: 0 12px;
  border-radius: 4px;
  background: var(--fmp-ui-primary-color, #18a058);
  color: #ffffff;
  font-size: 12px;
  line-height: 28px;
}
.fmp-ui-color-picker__done::after {
  border: 0;
}
.fmp-ui-color-picker__done--pressed {
  opacity: 0.86;
}
.fmp-ui-color-picker__banner {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  margin-bottom: 12px;
  border-radius: 6px;
}
.fmp-ui-color-picker__banner-text {
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.36);
  color: #ffffff;
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}
.fmp-ui-color-picker__swatches {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  row-gap: 8px;
  column-gap: 8px;
  margin-bottom: 14px;
}
.fmp-ui-color-picker__swatch {
  box-sizing: border-box;
  width: 26px;
  height: 26px;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: transform 0.16s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-color-picker__swatch--active {
  border-color: rgb(31, 34, 37);
  transform: scale(1.12);
}
.fmp-ui-color-picker__channels {
  display: flex;
  flex-direction: column;
  row-gap: 6px;
}
.fmp-ui-color-picker__channel {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.fmp-ui-color-picker__ch-label {
  width: 56px;
  color: rgb(82, 88, 96);
  font-family: Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}
.fmp-ui-color-picker__slider {
  flex: 1;
  margin: 4px 8px;
}
</style>
