<template>
  <view class="demo-page">
    <text class="demo-eyebrow">表单 · 24 栅格表单项</text>
    <text class="demo-heading">FormItemGi 栅格表单项</text>
    <view class="demo-card">
      <text class="demo-section-title">NForm + NGrid + NFormItemGi 多列联动校验</text>
      <NForm ref="formRef" :model="model" :rules="rules" data-demo-source>
        <NGrid :cols="24" :x-gap="12" :y-gap="8">
          <NFormItemGi :span="12" :x-gap="12" label="联系人" path="contact">
            <NInput v-model:value="model.contact" placeholder="姓名" />
          </NFormItemGi>
          <NFormItemGi :span="12" :x-gap="12" label="端口配额" path="port">
            <NInputNumber v-model:value="model.port" :min="1024" :max="65535" />
          </NFormItemGi>
          <NFormItemGi :span="24" :x-gap="12" label="通知邮箱" path="email">
            <NInput v-model:value="model.email" placeholder="user@example.com" clearable />
          </NFormItemGi>
        </NGrid>
      </NForm>
      <NSpace :size="8" style="margin-top: 10px">
        <NButton size="small" type="primary" @click="check">校验栅格表单</NButton>
        <NButton size="small" @click="reset">清除状态</NButton>
      </NSpace>
      <text class="demo-result">校验结果：{{ summary }}</text>
    </view>
    <view class="demo-card"><text class="demo-code" user-select>{{ snippet }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref, useTemplateRef } from 'vue'
import NButton from 'fuckmp-ui/button'
import NForm from 'fuckmp-ui/form'
import type { FormInst, FormRules } from 'fuckmp-ui/form/types'
import NFormItemGi from 'fuckmp-ui/form-item-gi'
import NGrid from 'fuckmp-ui/grid'
import NInput from 'fuckmp-ui/input'
import NInputNumber from 'fuckmp-ui/input-number'
import NSpace from 'fuckmp-ui/space'

const formRef = useTemplateRef<FormInst>('formRef')
const summary = ref('待校验')
const model = reactive({
  contact: '',
  port: 8080,
  email: 'invalid-mail'
})

const rules: FormRules = {
  contact: { required: true, message: '请填写联系人' },
  email: { required: true, type: 'email', message: '请输入合法邮箱地址' }
}

async function check() {
  const res = await formRef.value?.validate()
  if (!res) return
  summary.value = res.valid ? '全部通过' : res.errors.map(e => e.message).join('；')
}

function reset() {
  formRef.value?.restoreValidation()
  summary.value = '已重置'
}
</script>
