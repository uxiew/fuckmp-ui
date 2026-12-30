<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 单层扁平化零递归菜单</text>
    <text class="demo-heading">Menu 菜单</text>
    <view class="demo-card">
      <text class="demo-section-title">手风琴垂直菜单与水平导航条（{{ activeKey }}）</text>
      <NMenu v-model:value="activeKey" v-model:expanded-keys="expanded" :options="navItems" accordion data-demo-source />
      <view style="height: 12px;" />
      <NMenu v-model:value="activeKey" :options="topItems" mode="horizontal" />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NMenu from 'fuckmp-ui/menu'
import type { MenuOption } from 'fuckmp-ui/menu/types'

const activeKey = ref('overview')
const expanded = ref(['compile'])

const navItems: MenuOption[] = [
  { key: 'overview', label: '控制台总览', icon: '◈', badge: '新' },
  {
    key: 'compile',
    label: '编译流水线',
    icon: '⚙',
    children: [
      { key: 'wxml', label: 'WXML 静态折叠' },
      { key: 'skyline', label: 'Skyline 样式审计' }
    ]
  },
  { key: 'audit', label: '安全门禁（只读）', icon: '✓', disabled: true }
]

const topItems: MenuOption[] = [
  { key: 'overview', label: '总览' },
  { key: 'wxml', label: '模板' },
  { key: 'skyline', label: '渲染' }
]
</script>
