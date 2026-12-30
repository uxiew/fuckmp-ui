<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局 · 编译期内联</text>
    <text class="demo-heading">LayoutContent 布局内容区</text>
    <view class="demo-card">
      <text class="demo-section-title">自适应填充主内容区</text>
      <NLayoutContent :embedded="true" data-demo-source>
        <text>主工作区内容（支持 embedded 嵌入式底色与弹性撑满）</text>
      </NLayoutContent>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NLayoutContent from 'fuckmp-ui/layout-content'
</script>
