<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 轻量斑马纹与全网格线静态表</text>
    <text class="demo-heading">Table 表格</text>
    <view class="demo-card">
      <text class="demo-section-title">双引擎编译产物对照表</text>
      <NTable
        :headers="['模式', '组件实例', '适用场景']"
        :rows="rows"
        striped
        :single-line="false"
        data-demo-source
      />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NTable from 'fuckmp-ui/table'
import type { TableCell } from 'fuckmp-ui/table/types'

const rows: TableCell[][] = [
  ['inline', 0, 'Space / Flex / Grid 排版'],
  ['native', 1, '带状态表单与交互浮层']
]
</script>
