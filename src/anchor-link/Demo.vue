<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航 · 多级缩进章节锚点</text>
    <text class="demo-heading">AnchorLink 锚点链接</text>
    <view class="demo-card">
      <text class="demo-section-title">父子关系自动注入联动</text>
      <NAnchor v-model:value="target">
        <NAnchorLink title="快速上手" href="#quickstart" data-demo-source />
        <NAnchorLink title="配置说明" href="#config" :indent="1" />
        <NAnchorLink title="常见问题" href="#faq" />
      </NAnchor>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NAnchor from 'fuckmp-ui/anchor'
import NAnchorLink from 'fuckmp-ui/anchor-link'

const target = ref('#quickstart')
</script>
