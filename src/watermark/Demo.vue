<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 无点击遮挡防截屏水印</text>
    <text class="demo-heading">Watermark 水印</text>
    <view class="demo-card">
      <text class="demo-section-title">旋转阵列水印且内部按钮正常响应</text>
      <NWatermark content="内部机密 · 严禁外传" :rotate="-20" :rows="3" :cols="2" data-demo-source>
        <view style="padding: 16px 8px;">
          <text class="demo-copy">水印层置于 z-index 下层，无需依赖 WXSS pointer-events 即可保证全部子控件可点可控。</text>
          <view style="margin-top: 12px;">
            <NButton size="small" type="primary" @click="tapCount += 1">测试点击穿透（{{ tapCount }}）</NButton>
          </view>
        </view>
      </NWatermark>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NWatermark from 'fuckmp-ui/watermark'

const tapCount = ref(0)
</script>
