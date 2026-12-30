<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 组件与静态 Composable</text>
    <text class="demo-heading">Modal 模态框</text>
    <view class="demo-card">
      <text class="demo-section-title">受控 v-model:show 与 useModal() 静态组合式</text>
      <NSpace :size="10">
        <NButton type="primary" size="small" @click="openByComposable">useModal().create</NButton>
        <NButton type="warning" secondary size="small" @click="openWarningDialog">状态确认弹窗</NButton>
        <NButton size="small" @click="openBottomCard">底部卡片弹层</NButton>
      </NSpace>
      <NModal v-model:show="modalShow" :preset="modalPreset" :type="modalType"
        :title="modalTitle" :content="modalContent"
        :negative-text="modalNegativeText" :positive-text="modalPositiveText"
        :closable="modalClosable" :mask-closable="modalMaskClosable" :bordered="modalBordered"
        @positive-click="onConfirm" @negative-click="onCancel" data-demo-source />
      <NModal v-model:show="warningVisible" preset="dialog" type="warning" bordered title="权限变更提醒"
        content="切换渲染引擎后将重新挂载当前页面节点。"
        negative-text="稍后" positive-text="立即切换"
        @positive-click="onConfirm" @negative-click="onCancel" />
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
import { useModal } from 'fuckmp-ui/modal/composable'
import NSpace from 'fuckmp-ui/space'

const {
  modalShow,
  modalPreset,
  modalType,
  modalTitle,
  modalContent,
  modalPositiveText,
  modalNegativeText,
  modalClosable,
  modalMaskClosable,
  modalBordered,
  create
} = useModal()

const warningVisible = ref(false)
const cardVisible = ref(false)
const lastAction = ref('未触发')

function openByComposable() {
  create({
    preset: 'dialog',
    type: 'info',
    title: '发布确认',
    content: '确认将当前小程序组件配置同步至测试环境吗？',
    negativeText: '取消',
    positiveText: '确认发布'
  })
}

function openWarningDialog() {
  warningVisible.value = true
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
