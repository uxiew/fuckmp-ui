<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础</text>
    <text class="demo-heading">FloatButtonGroup 悬浮按钮组</text>
    <view class="demo-card">
      <text class="demo-section-title">扇出式展开与触发器 45° 旋转动效</text>
      <NFloatButtonGroup v-model:expanded="open" expandable data-demo-source>
        <NFloatButton icon="★" />
        <NFloatButton icon="⚙" />
      </NFloatButtonGroup>
      <text class="demo-result">菜单状态：{{ open ? '已展开' : '已收起' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NFloatButton from 'fuckmp-ui/float-button'
import NFloatButtonGroup from 'fuckmp-ui/float-button-group'

const open = ref(true)
</script>
