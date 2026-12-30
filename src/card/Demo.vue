<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 分段边线与按需具名插槽</text>
    <text class="demo-heading">Card 卡片</text>
    <view class="demo-card">
      <text class="demo-section-title">完整插槽（segmented · header-extra · footer · action）</text>
      <NCard title="编译构建摘要" segmented hoverable data-demo-source>
        <template #header-extra><NTag size="small" type="success">通过</NTag></template>
        <text class="demo-copy">本次构建产出 134 个原生页面与组件，WebView + Skyline 双引擎 0 告警。</text>
        <template #footer><text class="demo-copy">耗时 1.28s · 零虚拟 DOM 依赖</text></template>
        <template #action>
          <NSpace :size="8" justify="end">
            <NButton size="small" secondary @click="onAction('查看日志')">查看日志</NButton>
            <NButton size="small" type="primary" @click="onAction('立即预览')">立即预览</NButton>
          </NSpace>
        </template>
      </NCard>
      <text class="demo-result">最近操作：{{ lastAction }}</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">嵌入卡片（embedded）与无边框卡片</text>
      <NSpace :vertical="true" :size="10">
        <NCard title="Embedded 嵌入容器" embedded :bordered="false" size="small">
          适合移动端嵌套展示次级说明或订单汇总块，未传 footer/action 时零多余留白。
        </NCard>
        <NCard title="Borderless 无边框" :bordered="false" size="small">
          轻量内容卡片，适配浅色与暗黑双主题背景。
        </NCard>
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NCard from 'fuckmp-ui/card'
import NSpace from 'fuckmp-ui/space'
import NTag from 'fuckmp-ui/tag'

const lastAction = ref('点击卡片操作按钮体验交互')

function onAction(label: string) {
  lastAction.value = '已触发：' + label
}
</script>
