<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 就近轻量二次确认</text>
    <text class="demo-heading">Popconfirm 气泡确认</text>
    <view class="demo-card" style="padding-top: 64px; padding-bottom: 24px;">
      <text class="demo-section-title">原地弹出确认气泡（{{ result }}）</text>
      <NPopconfirm
        content="确定清理当前缓存快照吗？"
        type="error"
        positive-text="清理"
        @positive-click="onConfirm"
        data-demo-source
      >
        <template #trigger>
          <NButton type="error" size="small">删除快照</NButton>
        </template>
      </NPopconfirm>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NPopconfirm from 'fuckmp-ui/popconfirm'

const result = ref('等待确认')

function onConfirm() {
  result.value = '已执行清理'
}
</script>
