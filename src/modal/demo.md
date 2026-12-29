# NModal 最小用法

```vue
<NModal
  v-model:show="visible"
  preset="dialog"
  title="发布确认"
  content="确认提交当前变更吗？"
  negative-text="取消"
  positive-text="确认"
  @positive-click="onConfirm"
/>
```

底部卡片形态与自定义插槽见[完整展示页](../../examples/ui-showcase/src/pages/modal.vue)。
