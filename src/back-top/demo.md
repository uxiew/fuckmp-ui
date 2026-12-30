```vue
<template>
  <NBackTop :scroll-top="scrollTop" :visibility-height="180" @click="scrollTop = 0" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NBackTop from 'fuckmp-ui/back-top'

const scrollTop = ref(240)
</script>
```
