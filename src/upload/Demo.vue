<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">Upload 文件上传</text>
    <view class="demo-card">
      <text class="demo-section-title">文件卡片网格、状态徽标与配额控制</text>
      <NSpace :vertical="true" :size="10">
        <NUpload v-model:file-list="files" :max="4" data-demo-source />
        <NSpace :size="8">
          <NButton size="small" type="primary" @click="addMockFile">模拟新增附件</NButton>
          <NButton size="small" @click="resetFiles">恢复初始列表</NButton>
        </NSpace>
      </NSpace>
      <text class="demo-result">已选附件数：{{ files.length }} / 4</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NSpace from 'fuckmp-ui/space'
import NUpload from 'fuckmp-ui/upload'
import type { UploadFileInfo } from 'fuckmp-ui/upload/types'

const initialFiles: UploadFileInfo[] = [
  { id: 'f-1', name: '  skyline-arch.png  ', status: 'finished', percentage: 100 },
  { id: 'f-2', name: 'release-bundle.zip', status: 'uploading', percentage: 68 },
  { id: 'f-3', name: 'broken-cert.pem', status: 'error' }
]

const files = ref<UploadFileInfo[]>(initialFiles.slice())
const counter = ref(3)

function addMockFile() {
  if (files.value.length >= 4) return
  const next = counter.value + 1
  counter.value = next
  files.value = [
    ...files.value,
    { id: `f-${next}`, name: `artifact-0${next}.png`, status: 'finished', percentage: 100 }
  ]
}

function resetFiles() {
  files.value = initialFiles.slice()
}
</script>
