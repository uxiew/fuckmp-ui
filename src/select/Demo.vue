<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · PC 下拉转移动端底部弹层选择器</text>
    <text class="demo-heading">Select 选择器</text>
    <view class="demo-card">
      <text class="demo-section-title">单选清空、多选折叠与弹层内搜索过滤（Filterable）</text>
      <text class="demo-copy">PC 端悬浮下拉在小程序中自动适配为底部圆角弹层，支持大触控行高与搜索筛选。</text>
      <NSpace :vertical="true" :size="10">
        <NSelect
          v-model:value="engine"
          :options="engineOptions"
          placeholder="选择渲染引擎（可清空）"
          clearable
          data-demo-source
        />
        <NSelect
          v-model:value="modules"
          :options="moduleOptions"
          multiple
          filterable
          :max-tag-count="2"
          clearable
          placeholder="搜索并多选编译特性"
        />
        <NSelect v-model:value="locked" :options="engineOptions" disabled />
      </NSpace>
      <text class="demo-result">渲染引擎：{{ engine || '未选' }} · 已选模块：{{ modulesSummary }}</text>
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
const modules = ref<SelectModelValue>(['wxml', 'wxs', 'inline'])
const locked = ref<SelectModelValue>('webview')

const engineOptions = [
  { label: 'Skyline (glass-easel)', value: 'skyline' },
  { label: 'WebView 渲染引擎', value: 'webview' },
  { label: '旧版实验通道（已禁用）', value: 'legacy', disabled: true }
]

const moduleOptions = [
  { label: 'WXML 静态模板', value: 'wxml' },
  { label: 'WXS 视图层脚本', value: 'wxs' },
  { label: 'Inline 零实例展开', value: 'inline' },
  { label: 'WXSS 作用域样式', value: 'wxss' },
  { label: '静态 Composable', value: 'composable' }
]

const modulesSummary = computed(() =>
  Array.isArray(modules.value) && modules.value.length > 0 ? modules.value.join('、') : '无'
)
</script>
