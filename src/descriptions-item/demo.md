```vue
<template>
  <NDescriptions :column="2" bordered>
    <NDescriptionsItem label="字段一" value="内容一" />
    <NDescriptionsItem label="跨两列" value="整行说明" :span="2" />
  </NDescriptions>
</template>

<script setup lang="ts">
import NDescriptions from 'fuckmp-ui/descriptions'
import NDescriptionsItem from 'fuckmp-ui/descriptions-item'
</script>
```
