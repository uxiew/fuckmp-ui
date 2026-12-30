<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 扁平化零递归树形引擎</text>
    <text class="demo-heading">Tree 树形控件</text>
    <view class="demo-card">
      <text class="demo-section-title">展开折叠、复选与关键词过滤</text>
      <NTree
        v-model:expanded-keys="expanded"
        v-model:selected-keys="selected"
        v-model:checked-keys="checked"
        :data="treeData"
        checkable
        data-demo-source
      />
      <text class="demo-copy" style="margin-top: 8px;">已勾选：{{ checked.join('、') || '无' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTree from 'fuckmp-ui/tree'
import type { TreeKey, TreeOption } from 'fuckmp-ui/tree/types'

const expanded = ref<TreeKey[]>(['compiler'])
const selected = ref<TreeKey[]>(['inline-sfc'])
const checked = ref<TreeKey[]>(['wxs-es5'])

const treeData: TreeOption[] = [
  {
    key: 'compiler',
    label: '编译器核心',
    children: [
      { key: 'inline-sfc', label: '内联零实例展开' },
      { key: 'wxs-es5', label: 'WXS 零正则辅助模块' }
    ]
  },
  {
    key: 'runtime',
    label: '薄运行时桥接',
    children: [
      { key: 'setdata-batch', label: '同拍路径自动折叠' }
    ]
  }
]
</script>
