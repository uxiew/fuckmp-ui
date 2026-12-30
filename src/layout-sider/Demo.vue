<template>
  <view class="demo-page">
    <text class="demo-eyebrow">布局</text>
    <text class="demo-heading">LayoutSider 布局侧边栏</text>
    <view class="demo-card">
      <text class="demo-section-title">0.3s 宽度折叠与圆形箭头 180° 旋转</text>
      <NLayout :has-sider="true" embedded>
        <NLayoutSider
          v-model:collapsed="isCollapsed"
          :width="148"
          :collapsed-width="48"
          :show-collapsed-content="false"
          data-demo-source
        >
          <text style="font-size: 13px;">导航菜单区</text>
        </NLayoutSider>
        <NLayoutContent>
          <text>侧边栏状态：{{ isCollapsed ? '已折叠 (48px)' : '已展开 (148px)' }}</text>
        </NLayoutContent>
      </NLayout>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NLayout from 'fuckmp-ui/layout'
import NLayoutContent from 'fuckmp-ui/layout-content'
import NLayoutSider from 'fuckmp-ui/layout-sider'

const isCollapsed = ref(false)
</script>
