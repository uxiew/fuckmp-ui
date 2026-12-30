<template>
  <view class="demo-page">
    <text class="demo-eyebrow">基础</text>
    <text class="demo-heading">FloatButton 悬浮按钮</text>
    <view class="demo-card">
      <text class="demo-section-title">圆形主操作、方形描述与角标</text>
      <NSpace :size="16" align="center" data-demo-source>
        <NFloatButton type="primary" icon="＋" @click="count = count + 1" />
        <NFloatButton shape="square" icon="客服" :width="52" :height="52" badge="3" @click="count = count + 1" />
        <NFloatButton shape="square" icon="↑" description="顶部" :width="52" :height="52" @click="count = count + 1" />
      </NSpace>
      <text class="demo-result">点击次数：{{ count }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NFloatButton from 'fuckmp-ui/float-button'
import NSpace from 'fuckmp-ui/space'

const count = ref(0)
</script>
