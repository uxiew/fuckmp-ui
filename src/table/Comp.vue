<template fmp-mode="native">
  <view
    class="fmp-ui-table"
    :class="[
      'fmp-ui-table--' + (props.size || 'medium'),
      {
        'fmp-ui-table--bordered': props.bordered,
        'fmp-ui-table--single-line': props.singleLine,
        'fmp-ui-table--single-column': props.singleColumn
      }
    ]"
  >
    <view v-if="headerCells.length > 0" class="fmp-ui-table__head">
      <view
        v-for="col in headerCells"
        :key="col.colKey"
        class="fmp-ui-table__th"
        :class="{ 'fmp-ui-table__cell--divider': !col.isLast && !props.singleLine }"
      >
        <text class="fmp-ui-table__th-text">{{ col.label }}</text>
      </view>
    </view>

    <view
      v-for="row in bodyRows"
      :key="row.rowKey"
      class="fmp-ui-table__tr"
      :class="{
        'fmp-ui-table__tr--striped': props.striped && row.odd,
        'fmp-ui-table__tr--border': !row.isLast && !props.singleColumn
      }"
    >
      <view
        v-for="cell in row.cells"
        :key="cell.cellKey"
        class="fmp-ui-table__td"
        :class="{ 'fmp-ui-table__cell--divider': !cell.isLast && !props.singleLine }"
      >
        <text class="fmp-ui-table__td-text">{{ cell.text }}</text>
      </view>
    </view>
    <slot />
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { TableProps } from './types'

interface HeaderCellView {
  colKey: string
  label: string
  isLast: boolean
}

interface BodyCellView {
  cellKey: string
  text: string
  isLast: boolean
}

interface BodyRowView {
  rowKey: string
  odd: boolean
  isLast: boolean
  cells: BodyCellView[]
}

defineOptions({ name: 'NTable' })

const props = withDefaults(defineProps<TableProps>(), {
  headers: () => [],
  rows: () => [],
  bordered: true,
  striped: false,
  singleLine: true,
  singleColumn: false,
  size: 'medium'
})

const headerCells = ref<HeaderCellView[]>([])
const bodyRows = ref<BodyRowView[]>([])

watch(
  () => [props.headers, props.rows],
  () => {
    const hs = Array.isArray(props.headers) ? props.headers : []
    headerCells.value = hs.map((h, i) => ({
      colKey: `th-${i}`,
      label: `${h ?? ''}`,
      isLast: i === hs.length - 1
    }))

    const rs = Array.isArray(props.rows) ? props.rows : []
    bodyRows.value = rs.map((r, rIdx) => {
      const cols = Array.isArray(r) ? r : []
      return {
        rowKey: `tr-${rIdx}`,
        odd: rIdx % 2 === 1,
        isLast: rIdx === rs.length - 1,
        cells: cols.map((c, cIdx) => ({
          cellKey: `td-${rIdx}-${cIdx}`,
          text: `${c ?? ''}`,
          isLast: cIdx === cols.length - 1
        }))
      }
    })
  },
  { immediate: true }
)
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-table {
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  border-radius: var(--fmp-ui-radius, 6px);
  background: var(--fmp-ui-surface, #ffffff);
}
.fmp-ui-table--bordered {
  border: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-table__head {
  display: flex;
  flex-direction: row;
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
  background: rgb(250, 250, 252);
}
.fmp-ui-table__tr {
  display: flex;
  flex-direction: row;
}
.fmp-ui-table__tr--striped {
  background: rgb(250, 250, 252);
}
.fmp-ui-table__tr--border {
  border-bottom: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-table__th,
.fmp-ui-table__td {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
}
.fmp-ui-table--small .fmp-ui-table__th,
.fmp-ui-table--small .fmp-ui-table__td {
  padding: 7px 10px;
}
.fmp-ui-table--large .fmp-ui-table__th,
.fmp-ui-table--large .fmp-ui-table__td {
  padding: 13px 14px;
}
.fmp-ui-table__cell--divider {
  border-right: 1px solid var(--fmp-ui-border-color, rgb(239, 239, 245));
}
.fmp-ui-table__th-text {
  color: var(--fmp-ui-text-color, rgb(31, 34, 37));
  font-size: 13px;
  font-weight: 600;
}
.fmp-ui-table__td-text {
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  line-height: 1.45;
}
</style>
