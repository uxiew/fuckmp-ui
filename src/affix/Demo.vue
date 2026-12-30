<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 渲染线程零 setData 吸顶</text>
    <text class="demo-heading">Affix 固钉</text>
    <NAffix :top="0" background="#ffffff" bordered data-demo-source>
      <view style="display: flex; flex-direction: row; align-items: center; justify-content: space-between; padding: 12px 14px;">
        <text class="demo-section-title" style="margin-bottom: 0;">吸顶筛选栏（position: sticky）</text>
        <NButton size="tiny" type="primary">立即筛选</NButton>
      </view>
    </NAffix>
    <view class="demo-card" style="margin-top: 12px;">
      <text class="demo-section-title">向下滚动时顶部工具条保持吸附</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NAffix from 'fuckmp-ui/affix'
import NButton from 'fuckmp-ui/button'
</script>
