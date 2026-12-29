<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">DatePicker 日期选择</text>
    <view class="demo-card">
      <text class="demo-section-title">完整日期、年月与年份滚轮面板</text>
      <NSpace :vertical="true" :size="10">
        <NDatePicker v-model:value="releaseDate" clearable placeholder="选择发版日期" data-demo-source />
        <NDatePicker v-model:value="billingMonth" type="year-month" clearable placeholder="选择账单月份" />
        <NDatePicker v-model:value="archiveYear" type="year" disabled />
      </NSpace>
      <text class="demo-result">发版：{{ releaseDate || '未选' }} · 账期：{{ billingMonth || '未选' }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NDatePicker from 'fuckmp-ui/date-picker'
import NSpace from 'fuckmp-ui/space'

const releaseDate = ref<string | null>('2026-12-29')
const billingMonth = ref<string | null>('2026-12')
const archiveYear = ref<string | null>('2026')
</script>
