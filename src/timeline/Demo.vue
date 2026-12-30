<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 流程时序追踪</text>
    <text class="demo-heading">Timeline 时间线</text>
    <view class="demo-card">
      <text class="demo-section-title">语义节点色环与虚实连接线</text>
      <NTimeline data-demo-source>
        <NTimelineItem type="success" title="编译期解析" content="SFC 拆分为原生四件套" time="09:00" />
        <NTimelineItem type="info" title="路径折叠优化" content="同拍 setData 自动合并最小路径" time="09:15" line-type="dashed" />
        <NTimelineItem type="warning" title="双引擎核验" content="WebView 与 Skyline 零差异通过" time="09:30" last />
      </NTimeline>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NTimeline from 'fuckmp-ui/timeline'
import NTimelineItem from 'fuckmp-ui/timeline-item'
</script>
