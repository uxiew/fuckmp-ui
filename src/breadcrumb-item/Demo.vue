<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 单项分隔与点击态</text>
    <text class="demo-heading">BreadcrumbItem 面包屑项</text>
    <view class="demo-card">
      <text class="demo-section-title">局部覆盖分隔符与禁用项</text>
      <NBreadcrumb>
        <NBreadcrumbItem label="设置" separator="·" clickable data-demo-source />
        <NBreadcrumbItem label="安全权限" separator="·" disabled />
        <NBreadcrumbItem label="密钥详情" last />
      </NBreadcrumb>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NBreadcrumb from 'fuckmp-ui/breadcrumb'
import NBreadcrumbItem from 'fuckmp-ui/breadcrumb-item'
</script>
