<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · PC 宽表移动端横滑适配</text>
    <text class="demo-heading">DataTable 数据表格</text>
    <view class="demo-card">
      <text class="demo-section-title">移动端密度、斑马纹与筛选控制栏</text>
      <NSpace :size="8" align="center">
        <NButton size="small" :type="filterMode === 'all' ? 'primary' : 'default'" @click="setFilter('all')">全部 (5)</NButton>
        <NButton size="small" :type="filterMode === 'fast' ? 'primary' : 'default'" @click="setFilter('fast')">极速 (&lt;0.05ms)</NButton>
        <NButton size="small" secondary @click="toggleCompact">{{ compact ? '紧凑密度' : '标准密度' }}</NButton>
        <NButton size="small" secondary @click="toggleStriped">{{ striped ? '斑马纹: 开' : '斑马纹: 关' }}</NButton>
      </NSpace>
      <text class="demo-copy">宽列自动启用原生横向滑动（scroll-x），保持小屏可读性与固定列宽不挤压。</text>
      <NDataTable
        :columns="columns"
        :data="visibleRows"
        :size="compact ? 'small' : 'medium'"
        :striped="striped"
        :bordered="true"
        :single-line="false"
        @row-click="onRowPick"
        data-demo-source
      />
      <text class="demo-result">已选行：{{ pickedSummary }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NDataTable from 'fuckmp-ui/data-table'
import type { DataTableColumn, DataTableRowClickPayload } from 'fuckmp-ui/data-table/types'
import NSpace from 'fuckmp-ui/space'

const filterMode = ref<'all' | 'fast'>('all')
const compact = ref(true)
const striped = ref(true)
const pickedSummary = ref('点击表格任意行查看详情')

const columns: DataTableColumn[] = [
  { key: 'module', title: '编译模块', width: 138, ellipsis: true },
  { key: 'engine', title: '渲染引擎', width: 92, align: 'center' },
  { key: 'ipc', title: 'setData', width: 82, align: 'center' },
  { key: 'latency', title: '平均耗时', width: 86, align: 'right' },
  { key: 'grade', title: '评级', width: 72, align: 'center' }
]

const visibleRows = ref([
  { key: '1', module: 'inline-grid-sfc', engine: '双引擎', ipc: '0 次', latency: '0.00ms', grade: '极速', fast: true },
  { key: '2', module: 'wxs-view-helper', engine: '双引擎', ipc: '0 次', latency: '0.03ms', grade: '极速', fast: true },
  { key: '3', module: 'static-composable', engine: '双引擎', ipc: '1 次', latency: '0.04ms', grade: '极速', fast: true },
  { key: '4', module: 'reactivity-bridge', engine: '双引擎', ipc: '1 次', latency: '0.12ms', grade: '优秀', fast: false },
  { key: '5', module: 'virtual-list-pool', engine: 'Skyline', ipc: '1 次', latency: '0.09ms', grade: '优秀', fast: false }
])

function setFilter(mode: 'all' | 'fast') {
  filterMode.value = mode
  const all = [
    { key: '1', module: 'inline-grid-sfc', engine: '双引擎', ipc: '0 次', latency: '0.00ms', grade: '极速', fast: true },
    { key: '2', module: 'wxs-view-helper', engine: '双引擎', ipc: '0 次', latency: '0.03ms', grade: '极速', fast: true },
    { key: '3', module: 'static-composable', engine: '双引擎', ipc: '1 次', latency: '0.04ms', grade: '极速', fast: true },
    { key: '4', module: 'reactivity-bridge', engine: '双引擎', ipc: '1 次', latency: '0.12ms', grade: '优秀', fast: false },
    { key: '5', module: 'virtual-list-pool', engine: 'Skyline', ipc: '1 次', latency: '0.09ms', grade: '优秀', fast: false }
  ]
  visibleRows.value = mode === 'fast' ? all.filter(item => item.fast) : all
}

function toggleCompact() {
  compact.value = !compact.value
}

function toggleStriped() {
  striped.value = !striped.value
}

function onRowPick(payload: DataTableRowClickPayload) {
  const row = payload.row
  pickedSummary.value = String(row.module ?? '') + ' · ' + String(row.latency ?? '') + ' (' + String(row.grade ?? '') + ')'
}
</script>
