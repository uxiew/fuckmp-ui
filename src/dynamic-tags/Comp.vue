<template fmp-mode="native">
  <view
    class="fmp-ui-dynamic-tags"
    :class="[
      'fmp-ui-dynamic-tags--' + (props.size || 'medium'),
      { 'fmp-ui-dynamic-tags--disabled': props.disabled }
    ]"
  >
    <view
      v-for="item in tagRows"
      :key="item.rowKey"
      class="fmp-ui-dynamic-tags__chip"
      :class="[
        'fmp-ui-dynamic-tags__chip--' + (props.type || 'default'),
        { 'fmp-ui-dynamic-tags__chip--round': props.round }
      ]"
    >
      <text class="fmp-ui-dynamic-tags__text">{{ item.label }}</text>
      <view
        v-if="props.closable && !props.disabled"
        class="fmp-ui-dynamic-tags__close"
        hover-class="fmp-ui-dynamic-tags__close--pressed"
        @tap.stop="removeAt(item.index)"
      >
        <text class="fmp-ui-dynamic-tags__close-icon">×</text>
      </view>
    </view>

    <view v-if="editing && !props.disabled" class="fmp-ui-dynamic-tags__editor">
      <input
        class="fmp-ui-dynamic-tags__input"
        :value="draft"
        :placeholder="props.inputPlaceholder"
        focus
        @input="onDraftInput"
        @confirm="confirmDraft"
        @blur="confirmDraft"
      />
    </view>

    <button
      v-else-if="canAdd"
      class="fmp-ui-dynamic-tags__add"
      :class="{ 'fmp-ui-dynamic-tags__add--round': props.round }"
      :hover-class="props.disabled ? 'none' : 'fmp-ui-dynamic-tags__add--pressed'"
      :disabled="props.disabled"
      @tap="startEdit"
    >
      <text class="fmp-ui-dynamic-tags__add-text">{{ props.addText }}</text>
    </button>
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { DynamicTagsProps } from './types'

interface TagRowView {
  rowKey: string
  index: number
  label: string
}

defineOptions({ name: 'NDynamicTags' })

const props = withDefaults(defineProps<DynamicTagsProps>(), {
  max: 0,
  size: 'medium',
  type: 'default',
  closable: true,
  disabled: false,
  round: false,
  addText: '+ 添加',
  inputPlaceholder: '输入标签'
})

const value = defineModel<string[]>('value', { default: () => [] })

const emit = defineEmits<{
  create: [label: string]
  close: [payload: { index: number; value: string }]
  updateValue: [tags: string[]]
}>()

const editing = ref(false)
const draft = ref('')
const tagRows = ref<TagRowView[]>([])

watch(
  () => value.value,
  () => {
    const src = Array.isArray(value.value) ? value.value : []
    const next: TagRowView[] = []
    for (let i = 0; i < src.length; i += 1) {
      const label = `${src[i] ?? ''}`
      next.push({ rowKey: `${i}:${label}`, index: i, label })
    }
    tagRows.value = next
  },
  { immediate: true }
)

const canAdd = computed(() => {
  const maxCount = Math.floor(props.max || 0)
  const currentLen = (value.value || []).length
  return maxCount <= 0 || currentLen < maxCount
})

function startEdit() {
  if (props.disabled || !canAdd.value) return
  draft.value = ''
  editing.value = true
}

function onDraftInput(event: unknown) {
  const e = event as { detail?: { value?: string } }
  draft.value = `${e?.detail?.value ?? ''}`
}

function confirmDraft() {
  if (!editing.value) return
  const clean = draft.value.trim()
  editing.value = false
  draft.value = ''
  if (!clean) return
  const list = Array.isArray(value.value) ? [...value.value] : []
  const maxCount = Math.floor(props.max || 0)
  if (maxCount > 0 && list.length >= maxCount) return
  list.push(clean)
  value.value = list
  emit('create', clean)
  emit('updateValue', list)
}

function removeAt(index: number) {
  if (props.disabled) return
  const list = Array.isArray(value.value) ? [...value.value] : []
  if (index < 0 || index >= list.length) return
  const removed = list[index] ?? ''
  list.splice(index, 1)
  value.value = list
  emit('close', { index, value: removed })
  emit('updateValue', list)
}
</script>

<style scoped fmp-css-vars="preserve">
:host {
  display: block;
}
.fmp-ui-dynamic-tags {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  row-gap: 8px;
  column-gap: 8px;
}
.fmp-ui-dynamic-tags--disabled {
  opacity: 0.55;
}
.fmp-ui-dynamic-tags__chip {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--fmp-ui-border-color, rgb(224, 224, 230));
  border-radius: var(--fmp-ui-radius, 4px);
  background: rgb(250, 250, 252);
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 13px;
  animation: fmp-ui-tag-enter 0.18s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1)) both;
}
.fmp-ui-dynamic-tags--small .fmp-ui-dynamic-tags__chip {
  height: 24px;
  padding: 0 8px;
  font-size: 12px;
}
.fmp-ui-dynamic-tags--large .fmp-ui-dynamic-tags__chip {
  height: 32px;
  padding: 0 12px;
  font-size: 14px;
}
.fmp-ui-dynamic-tags__chip--round {
  border-radius: 999px;
}
.fmp-ui-dynamic-tags__chip--primary,
.fmp-ui-dynamic-tags__chip--success {
  border-color: rgba(24, 160, 88, 0.32);
  background: rgba(24, 160, 88, 0.1);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-dynamic-tags__chip--info {
  border-color: rgba(32, 128, 240, 0.32);
  background: rgba(32, 128, 240, 0.1);
  color: var(--fmp-ui-info-color, #2080f0);
}
.fmp-ui-dynamic-tags__chip--warning {
  border-color: rgba(240, 160, 32, 0.35);
  background: rgba(240, 160, 32, 0.12);
  color: var(--fmp-ui-warning-color, #f0a020);
}
.fmp-ui-dynamic-tags__chip--error {
  border-color: rgba(208, 48, 80, 0.32);
  background: rgba(208, 48, 80, 0.1);
  color: var(--fmp-ui-error-color, #d03050);
}
.fmp-ui-dynamic-tags__text {
  line-height: 1.2;
}
.fmp-ui-dynamic-tags__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-left: 5px;
  border-radius: 50%;
}
.fmp-ui-dynamic-tags__close--pressed {
  background: rgba(0, 0, 0, 0.08);
}
.fmp-ui-dynamic-tags__close-icon {
  font-size: 13px;
  line-height: 1;
}
.fmp-ui-dynamic-tags__add {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 28px;
  margin: 0;
  padding: 0 10px;
  border: 1px dashed var(--fmp-ui-border-color, rgb(214, 214, 222));
  border-radius: var(--fmp-ui-radius, 4px);
  background: #ffffff;
  color: var(--fmp-ui-text-color, rgb(51, 54, 57));
  font-size: 12px;
  transition: border-color 0.2s var(--fmp-ui-bezier, cubic-bezier(0.4, 0, 0.2, 1));
}
.fmp-ui-dynamic-tags__add::after {
  border: 0;
}
.fmp-ui-dynamic-tags--small .fmp-ui-dynamic-tags__add {
  height: 24px;
  padding: 0 8px;
}
.fmp-ui-dynamic-tags--large .fmp-ui-dynamic-tags__add {
  height: 32px;
  padding: 0 12px;
}
.fmp-ui-dynamic-tags__add--round {
  border-radius: 999px;
}
.fmp-ui-dynamic-tags__add--pressed {
  border-color: var(--fmp-ui-primary-color, #18a058);
  color: var(--fmp-ui-primary-color, #18a058);
}
.fmp-ui-dynamic-tags__editor {
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--fmp-ui-primary-color, #18a058);
  border-radius: var(--fmp-ui-radius, 4px);
  background: #ffffff;
  box-shadow: 0 0 0 2px rgba(24, 160, 88, 0.16);
}
.fmp-ui-dynamic-tags__input {
  width: 88px;
  height: 24px;
  font-size: 12px;
}
@keyframes fmp-ui-tag-enter {
  0% { opacity: 0; transform: scale(0.9); }
  100% { opacity: 1; transform: scale(1); }
}
</style>
