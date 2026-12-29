<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈</text>
    <text class="demo-heading">Modal 模态框</text>
    <view class="demo-card">
      <text class="demo-section-title">原生 page-container 确认对话框</text>
      <NSpace :size="10">
        <NButton type="primary" @click="openDialog">打开确认弹窗</NButton>
        <NButton @click="openBottomCard">底部卡片弹层</NButton>
      </NSpace>
      <NModal v-model:show="dialogVisible" preset="dialog" title="发布确认"
        content="确认将当前小程序组件配置同步至测试环境吗？"
        negative-text="取消" positive-text="确认发布"
        @positive-click="onConfirm" @negative-click="onCancel" data-demo-source />
      <NModal v-model:show="cardVisible" preset="card" position="bottom" title="配送时段">
        <text>已选择：今日 18:00 - 20:00 送达</text>
      </NModal>
      <text class="demo-result">最近操作：{{ lastAction }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NModal from 'fuckmp-ui/modal'
import NSpace from 'fuckmp-ui/space'

const dialogVisible = ref(false)
const cardVisible = ref(false)
const lastAction = ref('未触发')

function openDialog() {
  dialogVisible.value = true
}

function openBottomCard() {
  cardVisible.value = true
}

function onConfirm() {
  lastAction.value = '已确认发布'
}

function onCancel() {
  lastAction.value = '已取消'
}
</script>
