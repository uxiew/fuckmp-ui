<template>
  <view class="demo-page">
    <text class="demo-eyebrow">反馈 · 抽屉内容布局</text>
    <text class="demo-heading">DrawerContent 抽屉内容</text>
    <view class="demo-card">
      <text class="demo-section-title">三段式头部、原生滚动主体与底栏动作区</text>
      <NButton type="primary" size="small" @click="open">打开配置抽屉</NButton>
      <NDrawer v-model:show="visible" placement="right" :width="272">
        <NDrawerContent title="推送策略配置" closable data-demo-source>
          <NSpace :vertical="true" :size="10">
            <text>1. WebView 与 Skyline 双引擎共用同一套 WXML/WXSS 产物。</text>
            <text>2. 未传入 #footer 时自动省略底部分割栏与内边距。</text>
          </NSpace>
          <template #footer>
            <NButton size="small" @click="cancel">取消</NButton>
            <NButton size="small" type="primary" @click="save">保存</NButton>
          </template>
        </NDrawerContent>
      </NDrawer>
      <text class="demo-result">最近操作：{{ action }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NDrawer from 'fuckmp-ui/drawer'
import NDrawerContent from 'fuckmp-ui/drawer-content'
import NSpace from 'fuckmp-ui/space'

const visible = ref(false)
const action = ref('未操作')

function open() {
  visible.value = true
}

function cancel() {
  visible.value = false
  action.value = '已取消'
}

function save() {
  visible.value = false
  action.value = '已保存配置'
}
</script>
