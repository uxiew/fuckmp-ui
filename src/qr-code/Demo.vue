<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 标准 ISO 18004 矢量编码零 Canvas 竞态</text>
    <text class="demo-heading">QrCode 二维码</text>
    <view class="demo-card">
      <text class="demo-section-title">微信扫一扫可直接识别与自定义配色</text>
      <NSpace size="large" align="center">
        <NQrCode value="fuckmp-ui:naive-parity-114" :size="124" data-demo-source />
        <NQrCode value="skyline-zero-vdom-ready" :size="124" color="#18a058" error-correction-level="H" />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NQrCode from 'fuckmp-ui/qr-code'
import NSpace from 'fuckmp-ui/space'
</script>
