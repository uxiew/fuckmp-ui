<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 亮色气泡卡片与暗色 Tooltip</text>
    <text class="demo-heading">Popover 弹出信息</text>
    <view class="demo-card" style="padding-top: 56px; padding-bottom: 24px;">
      <text class="demo-section-title">点击触发亮色 Popover 与暗色 Tooltip</text>
      <NSpace size="large" align="center">
        <NPopover
          v-model:show="lightOpen"
          title="账单提示"
          content="本月免费构建额度剩余 86%"
          placement="top"
          data-demo-source
        >
          <template #trigger>
            <NButton size="small" type="primary">亮色 Popover</NButton>
          </template>
        </NPopover>
        <NPopover
          theme="dark"
          content="深色反转即 Naive Tooltip 形态"
          placement="bottom"
        >
          <template #trigger>
            <NButton size="small">暗色 Tooltip</NButton>
          </template>
        </NPopover>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NPopover from 'fuckmp-ui/popover'
import NSpace from 'fuckmp-ui/space'

const lightOpen = ref(false)
</script>
