<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈</text>
    <text class="demo-heading">Result 结果页</text>
    <view class="demo-card">
      <text class="demo-section-title">操作反馈与异常码状态</text>
      <NResult :status="currentStatus" :title="currentTitle" :description="currentDesc" data-demo-source>
        <template #footer>
          <NSpace :size="8" justify="center">
            <NButton size="small" type="primary" @click="setSuccess">成功态</NButton>
            <NButton size="small" @click="setWarning">告警态</NButton>
            <NButton size="small" @click="setNotFound">404 态</NButton>
          </NSpace>
        </template>
      </NResult>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NResult from 'fuckmp-ui/result'
import type { ResultStatus } from 'fuckmp-ui/result/types'
import NSpace from 'fuckmp-ui/space'

const currentStatus = ref<ResultStatus>('success')

const currentTitle = computed(() => {
  if (currentStatus.value === 'success') return '构建产物已就绪'
  if (currentStatus.value === 'warning') return '存在待确认配置'
  return '未找到目标分包页面'
})

const currentDesc = computed(() => {
  if (currentStatus.value === 'success') return '已通过 wcc / wcsc 静态校验与双引擎渲染核验'
  if (currentStatus.value === 'warning') return '请检查自定义导航栏安全区配置后再继续发布'
  return '请确认路由是否已写入 vue3mp.config.json'
})

function setSuccess() {
  currentStatus.value = 'success'
}

function setWarning() {
  currentStatus.value = 'warning'
}

function setNotFound() {
  currentStatus.value = '404'
}
</script>
