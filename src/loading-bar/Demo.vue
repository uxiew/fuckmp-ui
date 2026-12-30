<template>
  <view class="demo-page">
    <NLoadingBar :active="loadingBarActive" :status="loadingBarStatus" :progress="loadingBarProgress" />
    <text class="demo-eyebrow">反馈 · 非阻塞顶部异步进度条</text>
    <text class="demo-heading">LoadingBar 加载条</text>
    <view class="demo-card">
      <text class="demo-section-title">useLoadingBar 控制与内联进度预览</text>
      <NSpace>
        <NButton size="small" @click="start">开始 start()</NButton>
        <NButton size="small" type="primary" @click="finish">完成 finish()</NButton>
        <NButton size="small" type="error" @click="error">异常 error()</NButton>
      </NSpace>
      <view style="height: 14px;" />
      <NLoadingBar inline :progress="72" status="loading" :height="4" data-demo-source />
      <view style="height: 10px;" />
      <NLoadingBar inline :progress="100" status="error" :height="4" />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NLoadingBar from 'fuckmp-ui/loading-bar'
import { useLoadingBar } from 'fuckmp-ui/loading-bar/composable'
import NSpace from 'fuckmp-ui/space'

const { loadingBarActive, loadingBarStatus, loadingBarProgress, start, finish, error } = useLoadingBar()
</script>
