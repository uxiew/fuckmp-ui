<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈</text>
    <text class="demo-heading">Drawer 抽屉</text>
    <view class="demo-card">
      <text class="demo-section-title">标准 NDrawer + NDrawerContent 组合与底部抽屉</text>
      <NSpace :size="10">
        <NButton type="primary" @click="openRight">右侧抽屉</NButton>
        <NButton @click="openBottom">底部筛选抽屉</NButton>
      </NSpace>
      <NDrawer v-model:show="rightOpen" placement="right" :width="268" data-demo-source>
        <NDrawerContent title="构建诊断详情" closable>
          <text>当前编译模式：Native-first（零虚拟 DOM），支持 NDrawer + NDrawerContent 标准嵌套语法。</text>
          <template #footer>
            <NButton block size="small" type="primary" @click="closeRight">我知道了</NButton>
          </template>
        </NDrawerContent>
      </NDrawer>
      <NDrawer v-model:show="bottomOpen" placement="bottom" title="环境筛选" :height="220" round>
        <text>亦支持直接在 NDrawer 上传 title 的简写模式。</text>
      </NDrawer>
      <text class="demo-result">状态：{{ statusText }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NDrawer from 'fuckmp-ui/drawer'
import NDrawerContent from 'fuckmp-ui/drawer-content'
import NSpace from 'fuckmp-ui/space'

const rightOpen = ref(false)
const bottomOpen = ref(false)

const statusText = computed(() => {
  if (rightOpen.value) return '右侧抽屉已展开'
  if (bottomOpen.value) return '底部抽屉已展开'
  return '已收起'
})

function openRight() {
  rightOpen.value = true
}

function closeRight() {
  rightOpen.value = false
}

function openBottom() {
  bottomOpen.value = true
}
</script>
