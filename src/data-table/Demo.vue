<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 横向滚动双引擎表格</text>
    <text class="demo-heading">DataTable 数据表格</text>
    <view class="demo-card">
      <text class="demo-section-title">斑马纹、对齐与行点击事件</text>
      <NDataTable
        :columns="columns"
        :data="rows"
        striped
        :single-line="false"
        @row-click="onRowPick"
        data-demo-source
      />
      <text class="demo-copy" style="margin-top: 8px;">已选模块：{{ pickedName }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NDataTable from 'fuckmp-ui/data-table'
import type { DataTableColumn, DataTableRowClickPayload } from 'fuckmp-ui/data-table/types'

const pickedName = ref('reactivity-bridge')
const columns: DataTableColumn[] = [
  { key: 'module', title: '模块', width: 136, ellipsis: true },
  { key: 'ipc', title: '每拍 setData', width: 96, align: 'center' },
  { key: 'latency', title: '耗时', width: 84, align: 'right' }
]
const rows = [
  { key: '1', module: 'reactivity-bridge', ipc: '1 次', latency: '0.12ms' },
  { key: '2', module: 'inline-grid-sfc', ipc: '0 次', latency: '0.00ms' },
  { key: '3', module: 'wxs-view-helper', ipc: '0 次', latency: '0.03ms' }
]

function onRowPick(payload: DataTableRowClickPayload) {
  pickedName.value = String(payload.row.module ?? '')
}
</script>
