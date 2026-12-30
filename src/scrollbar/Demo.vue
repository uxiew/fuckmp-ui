<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局</text>
    <text class="demo-heading">Scrollbar 滚动容器</text>
    <view class="demo-card">
      <text class="demo-section-title">原生 scroll-view 纵向限高滚动</text>
      <NScrollbar max-height="120px" data-demo-source>
        <view style="padding: 8px 0;"><text>第 1 条运行记录 · Skyline 渲染管线正常</text></view>
        <view style="padding: 8px 0;"><text>第 2 条运行记录 · setData 同帧路径已合并</text></view>
        <view style="padding: 8px 0;"><text>第 3 条运行记录 · WXS 零正则辅助函数就绪</text></view>
        <view style="padding: 8px 0;"><text>第 4 条运行记录 · 组件树拍平小于 1000 节点</text></view>
        <view style="padding: 8px 0;"><text>第 5 条运行记录 · 双引擎静态校验通过</text></view>
      </NScrollbar>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NScrollbar from 'fuckmp-ui/scrollbar'
</script>
