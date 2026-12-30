<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · Naive UI 输入与移动端键盘适配</text>
    <text class="demo-heading">Input 输入框</text>
    <view class="demo-card">
      <text class="demo-section-title">双向绑定、一键清空与前后缀（Clearable · Prefix / Suffix）</text>
      <NSpace :vertical="true" :size="10">
        <NInput v-model:value="search" placeholder="输入组件或关键词" clearable @clear="onClear" data-demo-source />
        <NInput v-model:value="amount" placeholder="请输入金额" round clearable>
          <template #prefix><text>¥</text></template>
          <template #suffix><text>CNY</text></template>
        </NInput>
      </NSpace>
      <text class="demo-result">关键词：{{ search || '空' }} · 金额：¥{{ amount || '0' }} · 清空 {{ clearCount }} 次</text>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">组合输入（NInputGroup + NInputGroupLabel）</text>
      <NInputGroup>
        <NInputGroupLabel>https://</NInputGroupLabel>
        <NInput v-model:value="domain" placeholder="uxiew.github.io/fuckmp" clearable />
      </NInputGroup>
    </view>
    <view class="demo-card">
      <text class="demo-section-title">密码显隐、校验态与字数统计多行文本（Password · Status · Textarea）</text>
      <NSpace :vertical="true" :size="10">
        <NInput type="password" show-password-on="click" placeholder="输入密码（点击右侧切换显隐）" />
        <NInput status="warning" placeholder="警告状态提示（warning）" />
        <NInput status="error" placeholder="错误状态提示（error）" />
        <NInput
          v-model:value="remark"
          type="textarea"
          :rows="3"
          placeholder="填写备注信息（最多 60 字）"
          :maxlength="60"
          show-count
        />
      </NSpace>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NInput from 'fuckmp-ui/input'
import NInputGroup from 'fuckmp-ui/input-group'
import NInputGroupLabel from 'fuckmp-ui/input-group-label'
import NSpace from 'fuckmp-ui/space'

const search = ref('Vue 3.5')
const amount = ref('199.00')
const domain = ref('uxiew.github.io/fuckmp-ui')
const remark = ref('')
const clearCount = ref(0)

function onClear() {
  clearCount.value += 1
}
</script>
