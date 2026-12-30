<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 双引擎原生省略与展开</text>
    <text class="demo-heading">Ellipsis 文本省略</text>
    <view class="demo-card">
      <text class="demo-section-title">两行截断与点击展开/收起</text>
      <NEllipsis
        v-model:expanded="isOpen"
        :line-clamp="2"
        expand-trigger="click"
        :text="longParagraph"
        data-demo-source
      />
      <text class="demo-copy" style="margin-top: 8px;">状态：{{ isOpen ? '已展开全文（再次点击收起）' : '已截断为 2 行（点击文本展开）' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NEllipsis from 'fuckmp-ui/ellipsis'

const isOpen = ref(false)
const longParagraph =
  'FuckMP 在编译期将 Vue 3 Composition API 直接映射为原生微信小程序 Page 与 Component 产物；在 Skyline 渲染引擎中，省略号特性严格绑定于原生 text 标签的 max-lines 属性，本组件已自动抹平 WebView 与 Skyline 的单多行截断差异。'
</script>
