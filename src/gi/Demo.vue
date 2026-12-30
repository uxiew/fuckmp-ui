<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期静态列宽折叠</text>
    <text class="demo-heading">Gi 栅格项</text>
    <view class="demo-card">
      <text class="demo-section-title">跨列、偏移与尾部靠右</text>
      <view style="display: flex; flex-wrap: wrap; row-gap: 8px; margin: 0 -4px;">
        <NGi :span="8" :x-gap="8" data-demo-source>
          <text class="demo-tile" style="display: block; text-align: center;">span 8</text>
        </NGi>
        <NGi :span="8" :offset="8" :x-gap="8">
          <text class="demo-tile" style="display: block; text-align: center;">offset 8</text>
        </NGi>
        <NGi :span="6" :x-gap="8">
          <text class="demo-tile" style="display: block; text-align: center;">筛选区</text>
        </NGi>
        <NGi :span="6" :x-gap="8" suffix>
          <text class="demo-tile" style="display: block; text-align: center;">suffix</text>
        </NGi>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NGi from 'fuckmp-ui/gi'
</script>
