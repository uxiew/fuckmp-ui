<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示</text>
    <text class="demo-heading">List 列表</text>
    <view class="demo-card">
      <text class="demo-section-title">带边框、分割线与头尾插槽列表</text>
      <NList bordered clickable show-divider data-demo-source>
        <template #header>
          <text>构建管线检查清单</text>
        </template>
        <NListItem title="WXML 静态降级" description="零运行时虚拟节点解释开销" show-arrow @click="pick('WXML')">
          <template #suffix>
            <NTag type="success" size="small">已就绪</NTag>
          </template>
        </NListItem>
        <NListItem title="Skyline 双引擎同验" description="glass-easel 组件框架与自定义导航" show-arrow @click="pick('Skyline')">
          <template #suffix>
            <NTag type="info" size="small">双引擎</NTag>
          </template>
        </NListItem>
        <NListItem title="动态 Teleport 挂载" description="原生目标不模拟浏览器 DOM 注入" disabled />
        <template #footer>
          <text>点击列表项可触发交互反馈</text>
        </template>
      </NList>
      <text class="demo-result">最近点击：{{ lastClicked }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NList from 'fuckmp-ui/list'
import NListItem from 'fuckmp-ui/list-item'
import NTag from 'fuckmp-ui/tag'

const lastClicked = ref('尚未点击')

function pick(label: string) {
  lastClicked.value = label
}
</script>
