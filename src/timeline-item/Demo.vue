<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 自定义色环与插槽</text>
    <text class="demo-heading">TimelineItem 时间线项</text>
    <view class="demo-card">
      <text class="demo-section-title">自定义主色与横向时间轴</text>
      <NTimeline horizontal>
        <NTimelineItem color="#7c3aed" title="立项" time="Q1" data-demo-source />
        <NTimelineItem type="success" title="灰度" time="Q2" />
        <NTimelineItem type="info" title="正式" time="Q3" last />
      </NTimeline>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NTimeline from 'fuckmp-ui/timeline'
import NTimelineItem from 'fuckmp-ui/timeline-item'
</script>
