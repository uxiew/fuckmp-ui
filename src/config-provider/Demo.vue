<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 实时浅暗主题与品牌色令牌下发</text>
    <text class="demo-heading">ConfigProvider 全局配置</text>
    <view class="demo-card">
      <text class="demo-section-title">实时切换亮暗主题与 5 套 Naive UI 品牌色</text>
      <NSpace :size="8">
        <NButton size="small" :type="mode === 'light' ? 'primary' : 'default'" @click="setMode('light')">浅色主题</NButton>
        <NButton size="small" :type="mode === 'dark' ? 'primary' : 'default'" @click="setMode('dark')">暗黑主题</NButton>
      </NSpace>
      <NSpace :size="8" style="margin-top: 10px">
        <NButton size="tiny" color="#18a058" @click="setBrand('#18a058', 'Naive 绿')">Naive 绿</NButton>
        <NButton size="tiny" color="#2080f0" @click="setBrand('#2080f0', '晴空蓝')">晴空蓝</NButton>
        <NButton size="tiny" color="#f0a020" @click="setBrand('#f0a020', '琥珀橙')">琥珀橙</NButton>
        <NButton size="tiny" color="#d03050" @click="setBrand('#d03050', '玫瑰红')">玫瑰红</NButton>
        <NButton size="tiny" color="#7c3aed" @click="setBrand('#7c3aed', '极光紫')">极光紫</NButton>
      </NSpace>
      <NConfigProvider
        :theme="mode"
        :primary-color="brandColor"
        border-radius="8px"
        data-demo-source
      >
        <view style="padding: 14px; margin-top: 12px; border-radius: 10px;">
          <NSpace :vertical="true" :size="10">
            <NSpace :size="8" align="center">
              <NButton type="primary" size="small">主题主按钮</NButton>
              <NButton type="primary" secondary size="small">次要按钮</NButton>
              <NTag type="success" size="small">{{ brandName }}</NTag>
              <NSwitch v-model:value="enabled" />
            </NSpace>
            <NProgress :percentage="72" processing />
          </NSpace>
        </view>
      </NConfigProvider>
      <text class="demo-result">当前配置：{{ mode === 'dark' ? '暗黑' : '浅色' }} · 主色 {{ brandName }} ({{ brandColor }})</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NConfigProvider from 'fuckmp-ui/config-provider'
import type { ConfigTheme } from 'fuckmp-ui/config-provider/types'
import NProgress from 'fuckmp-ui/progress'
import NSpace from 'fuckmp-ui/space'
import NSwitch from 'fuckmp-ui/switch'
import NTag from 'fuckmp-ui/tag'

const mode = ref<ConfigTheme>('light')
const brandColor = ref('#18a058')
const brandName = ref('Naive 绿')
const enabled = ref(true)

function setMode(next: ConfigTheme) {
  mode.value = next
}

function setBrand(color: string, label: string) {
  brandColor.value = color
  brandName.value = label
}
</script>
