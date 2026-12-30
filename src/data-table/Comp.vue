<template fmp-mode="native">
  <view
    class="fmp-ui-data-table"
    :class="[
      'fmp-ui-data-table--' + (props.size || 'medium'),
      {
        'fmp-ui-data-table--bordered': props.bordered,
        'fmp-ui-data-table--single-line': props.singleLine
      }
    ]"
  >
    <scroll-view scroll-x enable-flex class="fmp-ui-data-table__scroll">
      <view class="fmp-ui-data-table__inner">
        <view class="fmp-ui-data-table__head">
          <view
            v-for="col in normalizedColumns"
            :key="col.key"
            class="fmp-ui-data-table__th"
            :class="[
              'fmp-ui-data-table__cell--' + col.align,
              { 'fmp-ui-data-table__cell--last': col.isLast }
            ]"
            :style="col.cellStyle"
          >
            <text class="fmp-ui-data-table__th-text">{{ col.title }}</text>
          </view>
        </view>

        <scroll-view
          v-if="props.maxHeight && normalizedRows.length > 0"
          scroll-y
          class="fmp-ui-data-table__body-scroll"
          :style="bodyMaxHeightStyle"
        >
          <view
            v-for="(row, rIdx) in normalizedRows"
            :key="row.id"
            class="fmp-ui-data-table__tr"
            :class="{
              'fmp-ui-data-table__tr--striped': props.striped && rIdx % 2 === 1,
              'fmp-ui-data-table__tr--last': row.isLast
            }"
            hover-class="fmp-ui-data-table__tr--pressed"
            :hover-stay-time="100"
            @tap="onRowTap(rIdx)"
          >
            <view
              v-for="cell in row.cells"
              :key="cell.colKey"
              class="fmp-ui-data-table__td"
              :class="[
                'fmp-ui-data-table__cell--' + cell.align,
                { 'fmp-ui-data-table__cell--last': cell.isLast }
              ]"
              :style="cell.cellStyle"
            >
              <text
                class="fmp-ui-data-table__td-text"
                :class="{ 'fmp-ui-data-table__td-text--ellipsis': cell.ellipsis }"
                :max-lines="cell.ellipsis ? 1 : 99"
              >{{ cell.text }}</text>
            </view>
          </view>
        </scroll-view>

        <view v-else-if="normalizedRows.length > 0" class="fmp-ui-data-table__body">
          <view
            v-for="(row, rIdx) in normalizedRows"
            :key="row.id"
            class="fmp-ui-data-table__tr"
            :class="{
              'fmp-ui-data-table__tr--striped': props.striped && rIdx % 2 === 1,
              'fmp-ui-data-table__tr--last': row.isLast
            }"
            hover-class="fmp-ui-data-table__tr--pressed"
            :hover-stay-time="100"
            @tap="onRowTap(rIdx)"
          >
            <view
              v-for="cell in row.cells"
              :key="cell.colKey"
              class="fmp-ui-data-table__td"
              :class="[
                'fmp-ui-data-table__cell--' + cell.align,
                { 'fmp-ui-data-table__cell--last': cell.isLast }
              ]"
              :style="cell.cellStyle"
            >
              <text
                class="fmp-ui-data-table__td-text"
                :class="{ 'fmp-ui-data-table__td-text--ellipsis': cell.ellipsis }"
                :max-lines="cell.ellipsis ? 1 : 99"
              >{{ cell.text }}</text>
            </view>
          </view>
        </view>

        <view v-else class="fmp-ui-data-table__empty">
          <text class="fmp-ui-data-table__empty-text">{{ props.emptyText }}</text>
          <slot name="empty" />
        </view>
      </view>
    </scroll-view>

    <slot />

    <view v-if="props.loading" class="fmp-ui-data-table__loading">
      <view class="fmp-ui-data-table__spinner">
        <view class="fmp-ui-data-table__spinner-ring" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DataTableAlign, DataTableProps, DataTableRowClickPayload } from './types'

defineOptions({ name: 'NDataTable' })

const props = withDefaults(defineProps<DataTableProps>(), {
  columns: () => [],
  data: () => [],
  rowKey: 'key',
  bordered: true,
  striped: false,
  singleLine: true,
  size: 'medium',
  loading: false,
  emptyText: '暂无数据',
  maxHeight: ''
})

const emit = defineEmits<{
  rowClick: [payload: DataTableRowClickPayload]
}>()

const normalizedColumns = computed(() => {
  const cols = props.columns || []
  return cols.map((col, idx) => {
    const w = col.width
    const cellStyle =
      w === undefined || w === ''
        ? 'flex: 1 0 100px; min-width: 100px;'
        : typeof w === 'number'
          ? `flex: 0 0 ${w}px; width: ${w}px;`
          : `flex: 0 0 ${w}; width: ${w};`
    return {
      key: col.key,
      title: col.title,
      align: (col.align || 'left') as DataTableAlign,
      ellipsis: !!col.ellipsis,
      cellStyle,
      isLast: idx === cols.length - 1
    }
  })
})

const normalizedRows = computed(() => {
  const rows = props.data || []
  const cols = normalizedColumns.value
  const keyField = props.rowKey || 'key'
  return rows.map((record, rIdx) => {
    const rawKey = record?.[keyField]
    const id = rawKey !== undefined && rawKey !== null ? `${rawKey}` : `row-${rIdx}`
    return {
      id,
      isLast: rIdx === rows.length - 1,
      cells: cols.map(col => {
        const val = record?.[col.key]
        return {
          colKey: col.key,
          text: val === undefined || val === null ? '' : `${val}`,
          align: col.align,
          ellipsis: col.ellipsis,
          cellStyle: col.cellStyle,
          isLast: col.isLast
        }
      })
    }
  })
})

const bodyMaxHeightStyle = computed(() =>
  props.maxHeight ? `max-height: ${props.maxHeight};` : ''
)

function onRowTap(rowIndex: number) {
  const row = (props.data || [])[rowIndex]
  if (!row) return
  emit('rowClick', { row, rowIndex })
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
  width: 100%;
}
.fmp-ui-data-table {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  overflow: hidden;
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-data-table--bordered {
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-data-table__scroll {
  width: 100%;
}
.fmp-ui-data-table__inner {
  display: flex;
  flex-direction: column;
  min-width: 100%;
}
.fmp-ui-data-table__head {
  display: flex;
  flex-direction: row;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  background: var(--fmp-ui-surface-embedded, rgb(250, 250, 252));
}
.fmp-ui-data-table__body,
.fmp-ui-data-table__body-scroll {
  display: flex;
  flex-direction: column;
  width: 100%;
}
.fmp-ui-data-table__tr {
  display: flex;
  flex-direction: row;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  background: var(--fmp-ui-surface, #ffffff);
  transition: background-color 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-data-table--bordered .fmp-ui-data-table__tr--last {
  border-bottom: 0;
}
.fmp-ui-data-table__tr--striped {
  background: rgb(250, 250, 252);
}
.fmp-ui-data-table__tr--pressed {
  background: rgba(24, 160, 88, 0.08);
}
.fmp-ui-data-table__th,
.fmp-ui-data-table__td {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 10px 12px;
}
.fmp-ui-data-table--small .fmp-ui-data-table__th,
.fmp-ui-data-table--small .fmp-ui-data-table__td {
  padding: 7px 10px;
}
.fmp-ui-data-table--large .fmp-ui-data-table__th,
.fmp-ui-data-table--large .fmp-ui-data-table__td {
  padding: 13px 16px;
}
.fmp-ui-data-table:not(.fmp-ui-data-table--single-line) .fmp-ui-data-table__th:not(.fmp-ui-data-table__cell--last),
.fmp-ui-data-table:not(.fmp-ui-data-table--single-line) .fmp-ui-data-table__td:not(.fmp-ui-data-table__cell--last) {
  border-right: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-data-table__cell--center {
  justify-content: center;
}
.fmp-ui-data-table__cell--right {
  justify-content: flex-end;
}
.fmp-ui-data-table__th-text {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}
.fmp-ui-data-table__td-text {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1.45;
  word-break: break-all;
}
.fmp-ui-data-table__td-text--ellipsis {
  display: block;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fmp-ui-data-table__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 16px;
}
.fmp-ui-data-table__empty-text {
  color: var(--fmp-ui-text-muted, rgb(142, 148, 156));
  font-size: 13px;
}
.fmp-ui-data-table__loading {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.64);
}
.fmp-ui-data-table__spinner {
  width: 22px;
  height: 11px;
  overflow: hidden;
  transform-origin: 50% 100%;
  animation: fmpTableSpin 0.85s linear infinite both;
}
.fmp-ui-data-table__spinner-ring {
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  border: 2px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: 50%;
}
@keyframes fmpTableSpin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
