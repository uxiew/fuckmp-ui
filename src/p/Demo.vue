<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">P 段落排版</text>
    <view class="demo-card">
      <text class="demo-section-title">三档阅读灰度层级与标准段距</text>
      <NP data-demo-source>
        <text>第一层级正文段落：FuckMP 将 Vue 3 单文件组件直接编译为原生微信小程序 Page 与 Component，消除虚拟 DOM diff 开销。</text>
      </NP>
      <NP :depth="2">
        <text>第二层级说明段落：同微任务拍内的多次响应式更新自动按最小路径折叠为单次 setData。</text>
      </NP>
      <NP :depth="3">
        <text>第三层级辅助注释：全部排版组件采用编译期 fmp-mode="inline" 展开，零实例开销。</text>
      </NP>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NP from 'fuckmp-ui/p'
</script>
