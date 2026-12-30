<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 移动端单列堆叠与规则校验</text>
    <text class="demo-heading">Form 表单</text>
    <view class="demo-card">
      <text class="demo-section-title">标签位置切换（移动端推荐 top 顶置）与整表禁用</text>
      <NSpace :size="8" style="margin-bottom: 12px">
        <NButton size="small" :type="placement === 'top' ? 'primary' : 'default'" @click="setPlacement('top')">顶置标签 (Mobile)</NButton>
        <NButton size="small" :type="placement === 'left' ? 'primary' : 'default'" @click="setPlacement('left')">左侧标签 (Compact)</NButton>
        <NButton size="small" secondary @click="toggleDisabled">{{ formDisabled ? '解除禁用' : '整表禁用' }}</NButton>
      </NSpace>
      <NForm
        ref="formRef"
        :model="formModel"
        :rules="rules"
        :disabled="formDisabled"
        :label-placement="placement"
        :label-width="76"
        data-demo-source
      >
        <NFormItem label="应用名称" path="appName">
          <NInput v-model:value="formModel.appName" placeholder="请输入 2-20 字小程序名称" clearable />
        </NFormItem>
        <NFormItem label="发布环境" path="env">
          <NSelect v-model:value="formModel.env" :options="envOptions" placeholder="点击打开底部选择器" />
        </NFormItem>
        <NFormItem label="并发配额" path="quota">
          <NInputNumber v-model:value="formModel.quota" :min="1" :max="100" />
        </NFormItem>
      </NForm>
      <NSpace :vertical="true" :size="8" style="margin-top: 8px">
        <NButton type="primary" block @click="submitForm">提交并校验</NButton>
        <NButton block secondary @click="resetForm">清除校验状态</NButton>
      </NSpace>
      <text class="demo-result">校验结果：{{ validationSummary }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref, useTemplateRef } from 'vue'
import NButton from 'fuckmp-ui/button'
import NForm from 'fuckmp-ui/form'
import type { FormInst, FormLabelPlacement, FormRules } from 'fuckmp-ui/form/types'
import NFormItem from 'fuckmp-ui/form-item'
import NInput from 'fuckmp-ui/input'
import NInputNumber from 'fuckmp-ui/input-number'
import NSelect from 'fuckmp-ui/select'
import NSpace from 'fuckmp-ui/space'

const formRef = useTemplateRef<FormInst>('formRef')
const placement = ref<FormLabelPlacement>('top')
const formDisabled = ref(false)
const validationSummary = ref('点击“提交并校验”体验规则提示')

const formModel = reactive({
  appName: '',
  env: '',
  quota: 10
})

const envOptions = [
  { label: '体验版 (Staging)', value: 'staging' },
  { label: '正式版 (Production)', value: 'prod' }
]

const rules: FormRules = {
  appName: { required: true, min: 2, message: '请输入至少 2 个字符的应用名称' },
  env: { required: true, message: '请选择发布环境' }
}

function setPlacement(next: FormLabelPlacement) {
  placement.value = next
}

async function submitForm() {
  const res = await formRef.value?.validate()
  if (!res) return
  validationSummary.value = res.valid
    ? '校验通过：' + formModel.appName + ' / ' + formModel.env + '（配额 ' + formModel.quota + '）'
    : '未通过：' + res.errors.map(item => item.message).join('；')
}

function resetForm() {
  formRef.value?.restoreValidation()
  validationSummary.value = '已清除校验提示'
}

function toggleDisabled() {
  formDisabled.value = !formDisabled.value
}
</script>
