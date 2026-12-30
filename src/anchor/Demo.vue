<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 章节大纲导轨联动</text>
    <text class="demo-heading">Anchor 侧边导航</text>
    <view class="demo-card">
      <text class="demo-section-title">当前定位章节：{{ activeSection }}</text>
      <NAnchor v-model:value="activeSection" data-demo-source>
        <NAnchorLink title="1. 编译架构概览" href="#arch" />
        <NAnchorLink title="1.1 静态模板内联" href="#inline" :indent="1" />
        <NAnchorLink title="2. Skyline 双引擎验证" href="#skyline" />
      </NAnchor>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NAnchor from 'fuckmp-ui/anchor'
import NAnchorLink from 'fuckmp-ui/anchor-link'

const activeSection = ref('#inline')
</script>
