<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · @ 光标词元解析与回填</text>
    <text class="demo-heading">Mention 提及</text>
    <view class="demo-card" style="padding-bottom: 140px;">
      <text class="demo-section-title">输入 @ 唤醒成员建议列表</text>
      <NMention v-model:value="note" :options="members" clearable data-demo-source />
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NMention from 'fuckmp-ui/mention'
import type { MentionOption } from 'fuckmp-ui/mention/types'

const note = ref('请 @lin 协助回归 Skyline ')

const members: MentionOption[] = [
  { label: '林工（渲染引擎）', value: 'lin', avatarText: '林' },
  { label: '周工（编译器）', value: 'zhou', avatarText: '周' },
  { label: '陈工（视觉交互）', value: 'chen', avatarText: '陈' }
]
</script>
