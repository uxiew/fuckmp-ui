<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 移动端底部抽屉与侧滑面板</text>
    <text class="demo-heading">Drawer 抽屉</text>
    <view class="demo-card">
      <text class="demo-section-title">移动端推荐：底部圆角筛选 Sheet（vs 右侧抽屉）</text>
      <text class="demo-copy">PC 端常用的右侧边栏在移动端更适合转换为底部圆角半屏抽屉，方便单手拇指操作。</text>
      <NSpace :vertical="true" :size="10">
        <NButton type="primary" block @click="openBottom">打开底部筛选抽屉（推荐）</NButton>
        <NButton secondary block @click="openRight">打开右侧详情抽屉（NDrawerContent）</NButton>
      </NSpace>
      <NDrawer v-model:show="bottomOpen" placement="bottom" :height="280" round data-demo-source>
        <NDrawerContent title="快速筛选条件" closable>
          <NSpace :size="8">
            <NButton size="small" :type="selectedTag === 'all' ? 'primary' : 'default'" @click="pickTag('all')">全部引擎</NButton>
            <NButton size="small" :type="selectedTag === 'skyline' ? 'primary' : 'default'" @click="pickTag('skyline')">Skyline</NButton>
            <NButton size="small" :type="selectedTag === 'webview' ? 'primary' : 'default'" @click="pickTag('webview')">WebView</NButton>
          </NSpace>
          <template #footer>
            <NSpace :size="10">
              <NButton size="small" @click="pickTag('all')">重置</NButton>
              <NButton size="small" type="primary" @click="closeBottom">应用筛选</NButton>
            </NSpace>
          </template>
        </NDrawerContent>
      </NDrawer>
      <NDrawer v-model:show="rightOpen" placement="right" :width="276">
        <NDrawerContent title="构建诊断详情" closable>
          <text>当前编译模式：Native-first（零虚拟 DOM），支持 NDrawer + NDrawerContent 标准嵌套语法与底部操作插槽。</text>
          <template #footer>
            <NButton block size="small" type="primary" @click="closeRight">我知道了</NButton>
          </template>
        </NDrawerContent>
      </NDrawer>
      <text class="demo-result">抽屉状态：{{ statusText }} · 当前筛选：{{ selectedTag }}</text>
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
const selectedTag = ref('skyline')

const statusText = computed(() => {
  if (bottomOpen.value) return '底部筛选抽屉已展开'
  if (rightOpen.value) return '右侧详情抽屉已展开'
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

function closeBottom() {
  bottomOpen.value = false
}

function pickTag(tag: string) {
  selectedTag.value = tag
}
</script>
