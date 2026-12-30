<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础 · 主题与令牌下发</text>
    <text class="demo-heading">ConfigProvider 全局配置</text>
    <view class="demo-card">
      <text class="demo-section-title">切换亮暗主题与品牌主色</text>
      <NSpace size="small">
        <NButton size="small" @click="toggleDark">{{ mode === 'dark' ? '切回亮色' : '切换暗色' }}</NButton>
        <NButton size="small" type="info" @click="toggleBrand">{{ customBrand ? '默认Naive绿' : '品牌紫主色' }}</NButton>
      </NSpace>
      <NConfigProvider
        :theme="mode"
        :primary-color="customBrand ? '#7c3aed' : ''"
        border-radius="8px"
        data-demo-source
      >
        <view style="padding: 12px; margin-top: 10px;">
          <NSpace size="small" align="center">
            <NButton type="primary">主题主按钮</NButton>
            <NTag type="success">受控令牌</NTag>
          </NSpace>
        </view>
      </NConfigProvider>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NConfigProvider from 'fuckmp-ui/config-provider'
import type { ConfigTheme } from 'fuckmp-ui/config-provider/types'
import NSpace from 'fuckmp-ui/space'
import NTag from 'fuckmp-ui/tag'

const mode = ref<ConfigTheme>('light')
const customBrand = ref(false)

function toggleDark() {
  mode.value = mode.value === 'light' ? 'dark' : 'light'
}

function toggleBrand() {
  customBrand.value = !customBrand.value
}
</script>
