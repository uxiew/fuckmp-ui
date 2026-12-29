<template>
  <view class="demo-page">
    <text class="demo-eyebrow">导航</text>
    <text class="demo-heading">Pagination 分页</text>
    <view class="demo-card">
      <text class="demo-section-title">折叠页码槽与简洁分页模式</text>
      <NSpace :vertical="true" :size="12">
        <NPagination v-model:page="current" :page-count="12" :page-slot="5" data-demo-source />
        <NPagination v-model:page="current" :item-count="115" :page-size="10" simple size="small" />
      </NSpace>
      <text class="demo-result">当前页码：第 {{ current }} / 12 页</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NPagination from 'fuckmp-ui/pagination'
import NSpace from 'fuckmp-ui/space'

const current = ref(4)
</script>
