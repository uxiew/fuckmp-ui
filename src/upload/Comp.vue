<template fmp-mode="native">
  <view class="fmp-ui-upload" :class="{ 'fmp-ui-upload--disabled': isDisabled }">
    <view class="fmp-ui-upload__grid">
      <view v-for="(item, idx) in fileList" :key="item.id" class="fmp-ui-upload__card"
        :class="{
          'fmp-ui-upload__card--error': item.status === 'error',
          'fmp-ui-upload__card--uploading': item.status === 'uploading'
        }"
        @tap="previewFile(idx)">
        <image v-if="item.url" class="fmp-ui-upload__thumb" :src="item.url" mode="aspectFill" />
        <view v-else class="fmp-ui-upload__placeholder">
          <text class="fmp-ui-upload__ext">FILE</text>
        </view>
        <view class="fmp-ui-upload__footer">
          <text class="fmp-ui-upload__name">{{ item.name.trim().slice(-12) }}</text>
        </view>
        <view v-if="item.status === 'uploading'" class="fmp-ui-upload__mask">
          <text class="fmp-ui-upload__mask-text">{{ item.percentage || 0 }}%</text>
        </view>
        <view v-else-if="item.status === 'error'" class="fmp-ui-upload__status-badge">
          <text class="fmp-ui-upload__status-text">失败</text>
        </view>
        <button v-if="props.showRemoveButton && !isDisabled" class="fmp-ui-upload__remove"
          aria-label="移除文件" @tap.stop="removeAt(idx)">
          <text class="fmp-ui-upload__remove-icon">×</text>
        </button>
      </view>

      <button v-if="canAddMore" class="fmp-ui-upload__trigger"
        :class="{ 'fmp-ui-upload__trigger--disabled': isDisabled }"
        :hover-class="isDisabled ? 'none' : 'fmp-ui-upload__trigger--pressed'"
        :disabled="isDisabled" @tap="chooseFiles">
        <text class="fmp-ui-upload__plus">＋</text>
        <text class="fmp-ui-upload__trigger-label">{{ props.triggerText }}</text>
        <text class="fmp-ui-upload__quota">{{ fileList.length }}/{{ maxCount }}</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { FormItemContext } from '../form-item/types'
import type { UploadFileInfo, UploadProps } from './types'

defineOptions({ name: 'NUpload' })

const props = withDefaults(defineProps<UploadProps>(), {
  max: 9,
  multiple: true,
  accept: 'image',
  disabled: false,
  showRemoveButton: true,
  triggerText: '上传'
})

const fileList = defineModel<UploadFileInfo[]>('fileList', { default: () => [] })
const emit = defineEmits<{
  change: [files: UploadFileInfo[]]
  remove: [payload: { file: UploadFileInfo; index: number }]
  preview: [payload: { file: UploadFileInfo; index: number }]
  oversize: [max: number]
}>()

const formItem = inject<FormItemContext | null>('fmp-ui-form-item', null)
const localSeed = ref(0)

const isDisabled = computed(() => Boolean(props.disabled) || (formItem ? formItem.disabled.value : false))
const maxCount = computed(() => Math.max(1, Math.floor(props.max || 9)))
const remainingQuota = computed(() => Math.max(0, maxCount.value - (fileList.value?.length ?? 0)))
const canAddMore = computed(() => remainingQuota.value > 0)

function appendChosenPaths(paths: Array<{ path: string; name?: string }>) {
  if (!paths.length) return
  const current = (fileList.value ?? []).slice()
  const limit = maxCount.value
  for (const entry of paths) {
    if (current.length >= limit) {
      emit('oversize', limit)
      break
    }
    const nextIdx = localSeed.value + 1
    localSeed.value = nextIdx
    const cleanName = entry.name || entry.path.split('/').pop() || `media-${nextIdx}.jpg`
    current.push({
      id: `upload-${Date.now()}-${nextIdx}`,
      name: cleanName,
      url: entry.path,
      status: 'finished',
      percentage: 100
    })
  }
  fileList.value = current
  emit('change', current)
  if (formItem) formItem.notifyChange()
}

function chooseFiles() {
  if (isDisabled.value) return
  if (remainingQuota.value <= 0) {
    emit('oversize', maxCount.value)
    return
  }
  const count = props.multiple ? Math.min(9, remainingQuota.value) : 1
  const mediaTypes: Array<'image' | 'video'> =
    props.accept === 'video' ? ['video'] : props.accept === 'media' ? ['image', 'video'] : ['image']

  const wxApi = (
    globalThis as unknown as {
      wx?: {
        chooseMedia?: (opts: {
          count: number
          mediaType: Array<'image' | 'video'>
          success: (res: { tempFiles?: Array<{ tempFilePath: string }> }) => void
        }) => void
      }
    }
  ).wx

  if (wxApi && typeof wxApi.chooseMedia === 'function') {
    wxApi.chooseMedia({
      count,
      mediaType: mediaTypes,
      success: res => {
        const picked = (res.tempFiles ?? []).map(item => ({ path: item.tempFilePath }))
        appendChosenPaths(picked)
      }
    })
  }
}

function removeAt(index: number) {
  if (isDisabled.value) return
  const current = (fileList.value ?? []).slice()
  if (index < 0 || index >= current.length) return
  const [removed] = current.splice(index, 1)
  fileList.value = current
  if (removed) {
    emit('remove', { file: removed, index })
  }
  emit('change', current)
  if (formItem) formItem.notifyChange()
}

function previewFile(index: number) {
  const target = (fileList.value ?? [])[index]
  if (!target) return
  emit('preview', { file: target, index })
  if (target.url) {
    const wxPreview = (
      globalThis as unknown as {
        wx?: {
          previewImage?: (opts: { current: string; urls: string[] }) => void
        }
      }
    ).wx
    if (wxPreview && typeof wxPreview.previewImage === 'function') {
      const urls = (fileList.value ?? []).map(item => item.url).filter((u): u is string => Boolean(u))
      if (urls.length > 0) {
        wxPreview.previewImage({ current: target.url, urls })
      }
    }
  }
}
</script>

<style scoped fmp-css-vars="preserve">
:host { display: block; width: 100%; }
.fmp-ui-upload { width: 100%; }
.fmp-ui-upload--disabled { opacity: 0.68; }
.fmp-ui-upload__grid {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}
.fmp-ui-upload__card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-sizing: border-box;
  width: 84px;
  height: 84px;
  margin: 0 10px 10px 0;
  overflow: hidden;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: 6px;
  background: rgb(247, 248, 250);
  animation: fmp-ui-upload-in 0.22s var(--fmp-ui-bezier-ease-out, cubic-bezier(0, 0, 0.2, 1)) both;
  transition: border-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
@keyframes fmp-ui-upload-in {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}
.fmp-ui-upload__card--error {
  border-color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-upload__thumb {
  width: 100%;
  height: 100%;
}
.fmp-ui-upload__placeholder {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
}
.fmp-ui-upload__ext {
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(24, 160, 88, 0.12);
  color: var(--fmp-ui-primary-color, #18a058);
  font-size: 11px;
  font-weight: 600;
}
.fmp-ui-upload__footer {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 2px 4px;
  background: rgba(15, 23, 42, 0.56);
}
.fmp-ui-upload__name {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #fff;
  font-size: 10px;
  text-align: center;
}
.fmp-ui-upload__mask {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.52);
}
.fmp-ui-upload__mask-text {
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}
.fmp-ui-upload__status-badge {
  position: absolute;
  top: 4px;
  left: 4px;
  padding: 1px 5px;
  border-radius: 3px;
  background: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-upload__status-text {
  color: #fff;
  font-size: 10px;
}
.fmp-ui-upload__remove {
  position: absolute;
  top: 3px;
  right: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin: 0;
  padding: 0;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.62);
}
.fmp-ui-upload__remove::after { border: 0; }
.fmp-ui-upload__remove-icon {
  color: #fff;
  font-size: 12px;
  line-height: 20px;
}
.fmp-ui-upload__trigger {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 84px;
  height: 84px;
  margin: 0 10px 10px 0;
  padding: 4px;
  border: 1px dashed rgb(204, 208, 216);
  border-radius: 6px;
  background: rgb(250, 250, 252);
  line-height: 1.25;
  transition:
    border-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)),
    background-color 0.22s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-upload__trigger--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  background: rgba(24, 160, 88, 0.05);
}
.fmp-ui-upload__trigger::after { border: 0; }
.fmp-ui-upload__plus {
  color: rgb(118, 124, 130);
  font-size: 20px;
}
.fmp-ui-upload__trigger-label {
  margin-top: 2px;
  color: rgb(82, 88, 96);
  font-size: 12px;
}
.fmp-ui-upload__quota {
  margin-top: 2px;
  color: rgb(158, 164, 170);
  font-size: 10px;
}
</style>
