<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 分组与危险操作浮层菜单</text>
    <text class="demo-heading">Dropdown 下拉菜单</text>
    <view class="demo-card" style="padding-bottom: 160px;">
      <text class="demo-section-title">最近执行：{{ lastKey }}</text>
      <NDropdown :options="actions" placement="bottom-start" @select="onSelect" data-demo-source>
        <NButton size="small">更多操作 ▾</NButton>
      </NDropdown>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NDropdown from 'fuckmp-ui/dropdown'
import type { DropdownKey, DropdownOption } from 'fuckmp-ui/dropdown/types'

const lastKey = ref<DropdownKey>('未点击')

const actions: DropdownOption[] = [
  { type: 'group', label: '常用操作' },
  { key: 'copy', label: '复制小程序路径', icon: '⎘' },
  { key: 'share', label: '转发体验码', icon: '↗' },
  { type: 'divider' },
  { key: 'revoke', label: '吊销访问令牌', icon: '×', danger: true }
]

function onSelect(payload: { key: DropdownKey; option: DropdownOption }) {
  lastKey.value = `${payload.option.label ?? payload.key}`
}
</script>
