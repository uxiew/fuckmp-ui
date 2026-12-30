<template fmp-mode="native">
  <view class="fmp-ui-heatmap">
    <view class="fmp-ui-heatmap__body">
      <view v-if="props.showWeekLabels" class="fmp-ui-heatmap__weekdays">
        <text class="fmp-ui-heatmap__weekday">一</text>
        <text class="fmp-ui-heatmap__weekday">三</text>
        <text class="fmp-ui-heatmap__weekday">五</text>
      </view>
      <scroll-view scroll-x class="fmp-ui-heatmap__scroll">
        <view class="fmp-ui-heatmap__columns">
          <view v-for="col in weekCols" :key="col.colKey" class="fmp-ui-heatmap__col">
            <view
              v-for="cell in col.cells"
              :key="cell.cellKey"
              class="fmp-ui-heatmap__cell"
              :class="{ 'fmp-ui-heatmap__cell--selected': selectedKey === cell.cellKey }"
              :style="cell.style"
              @tap="selectCell(cell)"
            />
          </view>
        </view>
      </scroll-view>
    </view>

    <view class="fmp-ui-heatmap__footer">
      <text class="fmp-ui-heatmap__summary">{{ activeSummary }}</text>
      <view v-if="props.showColorIndicator" class="fmp-ui-heatmap__legend">
        <text class="fmp-ui-heatmap__legend-text">{{ props.lessText }}</text>
        <view
          v-for="sw in legendSwatches"
          :key="sw.swKey"
          class="fmp-ui-heatmap__swatch"
          :style="sw.style"
        />
        <text class="fmp-ui-heatmap__legend-text">{{ props.moreText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { HeatmapDatum, HeatmapProps } from './types'

interface HeatmapCellView {
  cellKey: string
  date: string
  value: number
  style: string
}

interface HeatmapColView {
  colKey: string
  cells: HeatmapCellView[]
}

interface SwatchView {
  swKey: string
  style: string
}

defineOptions({ name: 'NHeatmap' })

const DEFAULT_COLORS = ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39']

const props = withDefaults(defineProps<HeatmapProps>(), {
  data: () => [],
  weeks: 14,
  colors: () => ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
  showWeekLabels: true,
  showColorIndicator: true,
  lessText: '少',
  moreText: '多',
  unit: '次活跃'
})

const emit = defineEmits<{
  cellClick: [datum: HeatmapDatum]
}>()

const weekCols = ref<HeatmapColView[]>([])
const legendSwatches = ref<SwatchView[]>([])
const selectedKey = ref('')
const activeSummary = ref('点击方格查看当日明细')

function pickColor(val: number, maxVal: number, palette: string[]): string {
  const levels = palette.length > 0 ? palette : DEFAULT_COLORS
  if (val <= 0 || maxVal <= 0) return levels[0] ?? '#ebedf0'
  const ratio = val / maxVal
  const idx = Math.min(levels.length - 1, Math.max(1, Math.ceil(ratio * (levels.length - 1))))
  return levels[idx] ?? '#216e39'
}

watch(
  () => [props.data, props.weeks, props.colors],
  () => {
    const palette = Array.isArray(props.colors) && props.colors.length >= 2 ? props.colors : DEFAULT_COLORS
    legendSwatches.value = palette.map((c, idx) => ({
      swKey: `sw-${idx}`,
      style: `background: ${c};`
    }))

    const src = Array.isArray(props.data) ? props.data : []
    const totalWeeks = Math.max(4, Math.min(53, Math.floor(props.weeks || 14)))
    const totalCells = totalWeeks * 7
    let maxVal = 0
    for (let i = 0; i < src.length; i += 1) {
      const v = src[i]?.value ?? 0
      if (v > maxVal) maxVal = v
    }

    const cols: HeatmapColView[] = []
    for (let w = 0; w < totalWeeks; w += 1) {
      const cells: HeatmapCellView[] = []
      for (let d = 0; d < 7; d += 1) {
        const idx = w * 7 + d
        const offset = src.length - totalCells + idx
        const entry = offset >= 0 && offset < src.length ? src[offset] : undefined
        const val = entry ? Math.max(0, entry.value) : 0
        const dateStr = entry?.date || `W${w + 1}-D${d + 1}`
        const bg = pickColor(val, maxVal, palette)
        cells.push({
          cellKey: `c-${w}-${d}`,
          date: dateStr,
          value: val,
          style: `background: ${bg};`
        })
      }
      cols.push({ colKey: `w-${w}`, cells })
    }
    weekCols.value = cols
  },
  { immediate: true }
)

function selectCell(cell: HeatmapCellView) {
  selectedKey.value = cell.cellKey
  activeSummary.value = `${cell.date}：${cell.value} ${props.unit || ''}`
  emit('cellClick', { date: cell.date, value: cell.value })
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-heatmap {
  box-sizing: border-box;
  width: 100%;
  padding: 12px;
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-heatmap__body {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  column-gap: 6px;
}
.fmp-ui-heatmap__weekdays {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  justify-content: space-around;
  padding: 4px 0;
}
.fmp-ui-heatmap__weekday {
  color: rgb(142, 148, 156);
  font-size: 10px;
  line-height: 1;
}
.fmp-ui-heatmap__scroll {
  flex: 1;
  min-width: 0;
}
.fmp-ui-heatmap__columns {
  display: inline-flex;
  flex-direction: row;
  column-gap: 3px;
  padding: 2px 0;
}
.fmp-ui-heatmap__col {
  display: flex;
  flex-direction: column;
  row-gap: 3px;
}
.fmp-ui-heatmap__cell {
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border-radius: 2px;
  transition: transform 0.14s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-heatmap__cell--selected {
  border: 1.5px solid rgb(31, 34, 37);
  transform: scale(1.18);
}
.fmp-ui-heatmap__footer {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}
.fmp-ui-heatmap__summary {
  color: rgb(118, 124, 130);
  font-size: 11px;
}
.fmp-ui-heatmap__legend {
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 3px;
}
.fmp-ui-heatmap__legend-text {
  margin: 0 2px;
  color: rgb(142, 148, 156);
  font-size: 10px;
}
.fmp-ui-heatmap__swatch {
  width: 10px;
  height: 10px;
  border-radius: 2px;
}
</style>
