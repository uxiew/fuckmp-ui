<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础</text>
    <text class="demo-heading">Text 文本排版</text>
    <view class="demo-card">
      <text class="demo-section-title">语义色、次级深度与行内代码胶囊</text>
      <NSpace :size="8" :vertical="true" data-demo-source>
        <NText type="primary" strong text="主色加粗强调文本" />
        <NText :depth="3" text="第三层级辅助说明文字" />
        <NText code text="pnpm add fuckmp-ui" selectable />
        <NText type="error" strikethrough text="已废弃的旧版配置项" />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NSpace from 'fuckmp-ui/space'
import NText from 'fuckmp-ui/text'
</script>
