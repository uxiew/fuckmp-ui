<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示 · 实测高度与透明度平滑手风琴容器</text>
    <text class="demo-heading">CollapseTransition 折叠过渡</text>
    <view class="demo-card">
      <NButton size="small" type="primary" @click="visible = !visible">
        {{ visible ? '收起详情' : '展开详情' }}
      </NButton>
      <view style="height: 10px;" />
      <NCollapseTransition :show="visible" data-demo-source>
        <view style="padding: 12px; border-radius: 6px; background: rgb(247, 248, 250);">
          <text style="font-size: 13px; color: rgb(51, 54, 57);">
            不依赖 Skyline 不支持的 CSS Grid 0fr -> 1fr，通过 useTemplateRef 测量内容高度驱动平滑展开与收起。
          </text>
        </view>
      </NCollapseTransition>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NButton from 'fuckmp-ui/button'
import NCollapseTransition from 'fuckmp-ui/collapse-transition'

const visible = ref(true)
</script>
