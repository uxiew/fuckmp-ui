```vue
<template>
  <NPopover title="提示" content="点击再次收起气泡" placement="top">
    <template #trigger>
      <NButton size="small">查看说明</NButton>
    </template>
  </NPopover>
</template>

<script setup lang="ts">
import NButton from 'fuckmp-ui/button'
import NPopover from 'fuckmp-ui/popover'
</script>
```
