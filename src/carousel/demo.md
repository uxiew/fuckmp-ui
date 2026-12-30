```vue
<template>
  <NCarousel v-model:current-index="current" :slides="slides" dot-type="line" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCarousel from 'fuckmp-ui/carousel'

const current = ref(0)
const slides = [
  { title: '第一屏', background: '#18a058' },
  { title: '第二屏', background: '#2080f0' }
]
</script>
```
