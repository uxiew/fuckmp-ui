<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 就近弹出单选与多选</text>
    <text class="demo-heading">Popselect 弹出选择</text>
    <view class="demo-card" style="padding-bottom: 140px;">
      <text class="demo-section-title">单选即收起与多选勾选</text>
      <NSpace size="large" align="center">
        <NPopselect v-model:value="env" :options="envOptions" data-demo-source>
          <template #trigger>
            <NButton size="small">环境：{{ env }}</NButton>
          </template>
        </NPopselect>
        <NPopselect v-model:value="channels" :options="channelOptions" multiple scrollable>
          <template #trigger>
            <NButton size="small" type="primary">渠道（{{ channels.length }}）</NButton>
          </template>
        </NPopselect>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NPopselect from 'fuckmp-ui/popselect'
import type { PopselectOption, PopselectValue } from 'fuckmp-ui/popselect/types'
import NSpace from 'fuckmp-ui/space'

const env = ref<PopselectValue>('Skyline')
const channels = ref<PopselectValue[]>(['wechat'])

const envOptions: PopselectOption[] = [
  { label: 'Skyline 引擎', value: 'Skyline' },
  { label: 'WebView 引擎', value: 'WebView' },
  { label: '灰度实验（禁用）', value: 'Gray', disabled: true }
]

const channelOptions: PopselectOption[] = [
  { label: '微信小程序', value: 'wechat' },
  { label: '体验版通道', value: 'trial' },
  { label: '正式版通道', value: 'prod' }
]
</script>
