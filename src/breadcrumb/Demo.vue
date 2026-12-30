<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 层级路径</text>
    <text class="demo-heading">Breadcrumb 面包屑</text>
    <view class="demo-card">
      <text class="demo-section-title">路径导航与自定义分隔符</text>
      <NBreadcrumb separator=">" data-demo-source>
        <NBreadcrumbItem label="工作台" clickable @click="activeTrail = '工作台'" />
        <NBreadcrumbItem label="订单中心" clickable @click="activeTrail = '订单中心'" />
        <NBreadcrumbItem label="订单详情" last />
      </NBreadcrumb>
      <text class="demo-copy" style="margin-top: 8px;">最近点击：{{ activeTrail }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NBreadcrumb from 'fuckmp-ui/breadcrumb'
import NBreadcrumbItem from 'fuckmp-ui/breadcrumb-item'

const activeTrail = ref('订单详情')
</script>
