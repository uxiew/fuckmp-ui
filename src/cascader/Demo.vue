<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">Cascader 级联选择</text>
    <view class="demo-card">
      <text class="demo-section-title">全路径、仅叶子文案与禁用节点</text>
      <NSpace :vertical="true" :size="10">
        <NCascader v-model:value="region" :options="regionTree" clearable placeholder="选择部署可用区" data-demo-source />
        <NCascader v-model:value="leafOnly" :options="regionTree" check-strategy="child" placeholder="仅展示叶子节点" />
        <NCascader v-model:value="lockedRegion" :options="regionTree" disabled />
      </NSpace>
      <text class="demo-result">当前可用区：{{ region || '未选' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCascader from 'fuckmp-ui/cascader'
import type { CascaderOption, CascaderValue } from 'fuckmp-ui/cascader/types'
import NSpace from 'fuckmp-ui/space'

const region = ref<CascaderValue | null>('sh-zone-a')
const leafOnly = ref<CascaderValue | null>('gz-zone-b')
const lockedRegion = ref<CascaderValue | null>('sh-zone-a')

const regionTree: CascaderOption[] = [
  {
    label: '华东地域',
    value: 'east',
    children: [
      {
        label: '上海集群',
        value: 'sh',
        children: [
          { label: '上海可用区 A', value: 'sh-zone-a' },
          { label: '上海可用区 B', value: 'sh-zone-b' }
        ]
      }
    ]
  },
  {
    label: '华南地域',
    value: 'south',
    children: [
      {
        label: '广州集群',
        value: 'gz',
        children: [
          { label: '广州可用区 B', value: 'gz-zone-b' },
          { label: '维护中节点', value: 'gz-maint', disabled: true }
        ]
      }
    ]
  }
]
</script>
