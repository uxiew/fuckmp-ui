<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 渐显加载与原生大图预览</text>
    <text class="demo-heading">Image 图片</text>
    <view class="demo-card">
      <text class="demo-section-title">圆角裁剪、加载占位与失败兜底</text>
      <NSpace size="medium" align="center">
        <NImage
          :src="sampleSvg"
          width="108px"
          height="80px"
          radius="8px"
          alt="绿意卡片"
          data-demo-source
        />
        <NImage
          src=""
          width="80px"
          height="80px"
          round
          alt="空地址兜底"
        />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NImage from 'fuckmp-ui/image'
import NSpace from 'fuckmp-ui/space'

const sampleSvg =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="216" height="160"><rect width="216" height="160" fill="%2318a058"/><circle cx="164" cy="44" r="22" fill="%2363e2b7"/></svg>'
</script>
