<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 叠层头像与点击平铺动效</text>
    <text class="demo-heading">AvatarGroup 头像组</text>
    <view class="demo-card">
      <text class="demo-section-title">点击展开间距与 +N 溢出聚合</text>
      <NAvatarGroup :options="members" :max="4" data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NAvatarGroup from 'fuckmp-ui/avatar-group'
import type { AvatarGroupOption } from 'fuckmp-ui/avatar-group/types'

const members: AvatarGroupOption[] = [
  { key: '1', name: '林工' },
  { key: '2', name: '周工' },
  { key: '3', name: '陈工' },
  { key: '4', name: '王工' },
  { key: '5', name: '赵工' },
  { key: '6', name: '孙工' }
]
</script>
