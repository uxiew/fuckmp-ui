<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 底部抽屉与零递归扁平树检索</text>
    <text class="demo-heading">TreeSelect 树型选择</text>
    <view class="demo-card">
      <text class="demo-section-title">部门树过滤选择（当前：{{ dept || '未选' }}）</text>
      <NTreeSelect v-model:value="dept" :options="orgTree" filterable clearable title="选择所属部门" data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTreeSelect from 'fuckmp-ui/tree-select'
import type { TreeSelectOption } from 'fuckmp-ui/tree-select/types'

const dept = ref('fe-compiler')

const orgTree: TreeSelectOption[] = [
  {
    key: 'eng',
    label: '基础研发部',
    children: [
      { key: 'fe-compiler', label: '编译器与工具链组' },
      { key: 'fe-skyline', label: 'Skyline 渲染引擎组' }
    ]
  },
  {
    key: 'qa',
    label: '质量工程部',
    children: [
      { key: 'qa-e2e', label: '真机自动化验收组' }
    ]
  }
]
</script>
