<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 结构化详情字段</text>
    <text class="demo-heading">Descriptions 描述列表</text>
    <view class="demo-card">
      <text class="demo-section-title">带边框双列详情与整行跨列</text>
      <NDescriptions title="订单核验信息" :column="2" bordered label-placement="left" data-demo-source>
        <NDescriptionsItem label="单号" value="FMP-202612" />
        <NDescriptionsItem label="引擎" value="Skyline" />
        <NDescriptionsItem label="收货地址" value="东京都新宿区西新宿二丁目 8-1" :span="2" />
      </NDescriptions>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NDescriptions from 'fuckmp-ui/descriptions'
import NDescriptionsItem from 'fuckmp-ui/descriptions-item'
</script>
