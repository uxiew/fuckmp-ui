<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈</text>
    <text class="demo-heading">ActionSheet 动作面板</text>
    <view class="demo-card">
      <text class="demo-section-title">底部语义化动作菜单与危险操作高亮</text>
      <NSpace :size="8">
        <NButton type="primary" @click="sheetVisible = true">打开版本操作菜单</NButton>
      </NSpace>
      <NActionSheet v-model:show="sheetVisible" title="版本构建操作" description="选择要对 0.1.0-beta.1 执行的动作"
        :options="actions" @select="onSelect" @cancel="onCancel" data-demo-source />
      <text class="demo-result">最近动作：{{ lastAction }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NActionSheet from 'fuckmp-ui/action-sheet'
import type { ActionSheetKey, ActionSheetOption } from 'fuckmp-ui/action-sheet/types'
import NButton from 'fuckmp-ui/button'
import NSpace from 'fuckmp-ui/space'

const sheetVisible = ref(false)
const lastAction = ref('未触发')

const actions: ActionSheetOption[] = [
  { key: 'preview', label: '生成体验版二维码', description: '同时构建 WebView 与 Skyline', type: 'primary' },
  { key: 'audit', label: '运行包导出契约检查' },
  { key: 'freeze', label: '锁定线上灰度（无权限）', disabled: true },
  { key: 'rollback', label: '回滚上一测试构建', type: 'error' }
]

function onSelect(payload: { key: ActionSheetKey; option: ActionSheetOption }) {
  lastAction.value = `${payload.option.label} (${payload.key})`
}

function onCancel() {
  lastAction.value = '已取消'
}
</script>
