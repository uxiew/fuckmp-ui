<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据展示</text>
    <text class="demo-heading">ListItem 列表项</text>
    <view class="demo-card">
      <text class="demo-section-title">前缀头像、主副文案与后缀操作</text>
      <NList bordered>
        <NListItem title="版本通道" description="0.1.0-beta.1 · 预发布协同轨道" clickable show-arrow @click="bumpCount" data-demo-source>
          <template #prefix>
            <NAvatar size="small">β</NAvatar>
          </template>
          <template #suffix>
            <NBadge :value="taps" />
          </template>
        </NListItem>
        <NListItem title="只读归档记录" description="禁用项不会响应点击与按压态" disabled show-arrow @click="bumpCount" />
      </NList>
      <text class="demo-result">有效点击次数：{{ taps }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NAvatar from 'fuckmp-ui/avatar'
import NBadge from 'fuckmp-ui/badge'
import NList from 'fuckmp-ui/list'
import NListItem from 'fuckmp-ui/list-item'

const taps = ref(1)

function bumpCount() {
  taps.value += 1
}
</script>
