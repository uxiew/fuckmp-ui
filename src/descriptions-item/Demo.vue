<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 键值单元格跨列</text>
    <text class="demo-heading">DescriptionsItem 描述列表项</text>
    <view class="demo-card">
      <text class="demo-section-title">顶部标签与自定义插槽内容</text>
      <NDescriptions :column="2" bordered label-placement="top">
        <NDescriptionsItem label="版本号" value="0.1.0-beta.1" data-demo-source />
        <NDescriptionsItem label="构建状态">
          <NTag type="success" size="small">通过</NTag>
        </NDescriptionsItem>
      </NDescriptions>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NDescriptions from 'fuckmp-ui/descriptions'
import NDescriptionsItem from 'fuckmp-ui/descriptions-item'
import NTag from 'fuckmp-ui/tag'
</script>
