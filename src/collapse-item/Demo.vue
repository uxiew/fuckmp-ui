<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示</text>
    <text class="demo-heading">CollapseItem 折叠项</text>
    <view class="demo-card">
      <text class="demo-section-title">右侧附加插槽与禁用项</text>
      <NCollapse v-model:expanded-names="active">
        <NCollapseItem title="配送说明" name="shipping" data-demo-source>
          <template #header-extra><NTag size="small" type="info">次日达</NTag></template>
          <text>工作日 18:00 前下单可享同城次日送达服务。</text>
        </NCollapseItem>
        <NCollapseItem title="暂不可用项" name="locked" disabled>
          <text>锁定内容</text>
        </NCollapseItem>
      </NCollapse>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCollapse from 'fuckmp-ui/collapse'
import NCollapseItem from 'fuckmp-ui/collapse-item'
import NTag from 'fuckmp-ui/tag'

const active = ref<string[]>(['shipping'])
</script>
