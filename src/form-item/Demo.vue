<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">FormItem 表单项</text>
    <view class="demo-card">
      <text class="demo-section-title">独立状态反馈与顶部/左侧标签布局</text>
      <NSpace :vertical="true" :size="12">
        <NFormItem label="服务域名" required :validation-status="domainStatus" :feedback="domainFeedback" data-demo-source>
          <NInput v-model:value="domain" placeholder="例如 api.example.com" />
        </NFormItem>
        <NFormItem label="告警阈值" label-placement="left" :label-width="76" validation-status="warning" feedback="超过 80% 将触发微信服务通知">
          <NSlider v-model:value="threshold" :min="0" :max="100" />
        </NFormItem>
        <NFormItem label="服务评分" label-placement="left" :label-width="76">
          <NRate v-model:value="score" />
        </NFormItem>
      </NSpace>
      <text class="demo-result">域名：{{ domain || '未填写' }} · 阈值：{{ threshold }}%</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NFormItem from 'fuckmp-ui/form-item'
import NInput from 'fuckmp-ui/input'
import NRate from 'fuckmp-ui/rate'
import NSlider from 'fuckmp-ui/slider'
import NSpace from 'fuckmp-ui/space'

const domain = ref('mp.example.com')
const threshold = ref(85)
const score = ref(4)

const domainStatus = computed(() => (domain.value.includes('.') ? 'success' : 'error'))
const domainFeedback = computed(() =>
  domain.value.includes('.') ? '域名格式有效' : '请输入包含点号的合法域名'
)
</script>
