```vue
<template>
  <NDescriptions title="服务状态" :column="2" bordered>
    <NDescriptionsItem label="运行环境" value="微信小程序" />
    <NDescriptionsItem label="渲染模式" value="双引擎原生" />
  </NDescriptions>
</template>

<script setup lang="ts">
import NDescriptions from 'fuckmp-ui/descriptions'
import NDescriptionsItem from 'fuckmp-ui/descriptions-item'
</script>
```
