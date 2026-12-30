<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 编译期内联排版</text>
    <text class="demo-heading">Li 列表项</text>
    <view class="demo-card">
      <text class="demo-section-title">圆点符号与自定义序号列表项</text>
      <view style="display: flex; flex-direction: column; row-gap: 6px;">
        <NLi data-demo-source>
          <text>默认主色圆点标记（marker="•"），多行折行自动悬挂缩进</text>
        </NLi>
        <NLi marker="1.">
          <text>支持传入有序编号或自定义图标字符（marker="1."）</text>
        </NLi>
        <NLi marker="✓">
          <text>零组件实例开销，直接展开为双引擎原生 Flex 行</text>
        </NLi>
      </view>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NLi from 'fuckmp-ui/li'
</script>
