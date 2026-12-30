<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">Select 选择器</text>
    <view class="demo-card">
      <text class="demo-section-title">单选、搜索过滤与多选折叠计数</text>
      <NSpace :vertical="true" :size="10">
        <NSelect v-model:value="engine" :options="engineOptions" placeholder="选择渲染引擎" clearable data-demo-source />
        <NSelect v-model:value="modules" :options="moduleOptions" multiple filterable :max-tag-count="2" clearable placeholder="搜索并选择编译模块" />
        <NSelect v-model:value="locked" :options="engineOptions" disabled />
      </NSpace>
      <text class="demo-result">引擎：{{ engine || '未选' }} · 模块：{{ modulesSummary }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NSelect from 'fuckmp-ui/select'
import type { SelectModelValue } from 'fuckmp-ui/select/types'
import NSpace from 'fuckmp-ui/space'

const engine = ref<SelectModelValue>('skyline')
const modules = ref<SelectModelValue>(['wxml', 'wxs'])
const locked = ref<SelectModelValue>('webview')

const engineOptions = [
  { label: 'Skyline (glass-easel)', value: 'skyline' },
  { label: 'WebView 渲染引擎', value: 'webview' },
  { label: '实验渲染通道（暂不可用）', value: 'legacy', disabled: true }
]

const moduleOptions = [
  { label: 'WXML 静态模板', value: 'wxml' },
  { label: 'WXS 视图层脚本', value: 'wxs' },
  { label: 'WXSS 作用域样式', value: 'wxss' }
]

const modulesSummary = computed(() =>
  Array.isArray(modules.value) && modules.value.length > 0 ? modules.value.join('、') : '无'
)
</script>
