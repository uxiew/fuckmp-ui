<template>
  <view class="demo-page">
    <text class="demo-eyebrow">数据录入</text>
    <text class="demo-heading">Form 表单</text>
    <view class="demo-card">
      <text class="demo-section-title">规则校验与禁用继承</text>
      <NForm ref="formRef" :model="formModel" :rules="rules" :disabled="formDisabled" label-placement="left" :label-width="76" data-demo-source>
        <NFormItem label="应用名称" path="appName">
          <NInput v-model:value="formModel.appName" placeholder="请输入 2-20 字名称" clearable />
        </NFormItem>
        <NFormItem label="运行环境" path="env">
          <NSelect v-model:value="formModel.env" :options="envOptions" placeholder="请选择发布环境" />
        </NFormItem>
        <NFormItem label="并发配额" path="quota">
          <NInputNumber v-model:value="formModel.quota" :min="1" :max="100" />
        </NFormItem>
      </NForm>
      <NSpace :size="8">
        <NButton type="primary" size="small" @click="submitForm">提交校验</NButton>
        <NButton size="small" @click="resetForm">清除校验</NButton>
        <NButton size="small" @click="toggleDisabled">{{ formDisabled ? '解除禁用' : '整表禁用' }}</NButton>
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
import type { FormInst, FormRules } from 'fuckmp-ui/form/types'
import NFormItem from 'fuckmp-ui/form-item'
import NInput from 'fuckmp-ui/input'
import NInputNumber from 'fuckmp-ui/input-number'
import NSelect from 'fuckmp-ui/select'
import NSpace from 'fuckmp-ui/space'

const formRef = useTemplateRef<FormInst>('formRef')
const formDisabled = ref(false)
const validationSummary = ref('待校验')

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
  env: { required: true, message: '请选择运行环境' }
}

async function submitForm() {
  const res = await formRef.value?.validate()
  if (!res) return
  validationSummary.value = res.valid
    ? '通过（' + formModel.appName + ' / ' + formModel.env + '）'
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
